import { Router } from 'express';
import { supabase } from '../config/supabase.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Register new account (defaults role to 'pencari' unless 'pemilik' specified)
router.post('/register', async (req, res) => {
  const { email, password, full_name, role } = req.body;
  if (!email || !password || !full_name) {
    return res
      .status(400)
      .json({ error: 'Nama, email, dan kata sandi wajib diisi.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'Kata sandi minimal 8 karakter.' });
  }

  const safeRole = role === 'pemilik' ? 'pemilik' : 'pencari';

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name,
        role: safeRole,
      },
    },
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(201).json({
    message: 'Pendaftaran berhasil. Silakan cek email untuk kode verifikasi.',
    user: data.user,
    session: data.session,
  });
});

// Login with email & password
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi.' });
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return res.status(401).json({ error: error.message });
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', data.user.id)
    .single();

  return res.json({
    user: data.user,
    profile,
    session: data.session,
  });
});

// Forgot password: send OTP / reset email
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email wajib diisi.' });
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email);
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ message: 'Kode verifikasi telah dikirim ke email Anda.' });
});

// Verify 4/6-digit OTP code (signup or recovery)
router.post('/verify-otp', async (req, res) => {
  const { email, token, type = 'email' } = req.body;
  if (!email || !token) {
    return res.status(400).json({ error: 'Email dan kode OTP wajib diisi.' });
  }

  const { data, error } = await supabase.auth.verifyOtp({
    email,
    token,
    type,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({
    message: 'Kode berhasil diverifikasi.',
    session: data.session,
    user: data.user,
  });
});

// Update password (requires valid session token)
router.post('/reset-password', requireAuth, async (req, res) => {
  const { password } = req.body;
  if (!password || password.length < 8) {
    return res.status(400).json({ error: 'Kata sandi baru minimal 8 karakter.' });
  }

  const { error } = await req.supabase.auth.updateUser({ password });
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ message: 'Kata sandi berhasil diperbarui.' });
});

// Get current user profile & role
router.get('/me', requireAuth, (req, res) => {
  return res.json({
    user: req.user,
    profile: req.profile,
  });
});

// Pick / switch role ('pencari' or 'pemilik')
router.patch('/role', requireAuth, async (req, res) => {
  const { role } = req.body;
  if (!['pencari', 'pemilik'].includes(role)) {
    return res
      .status(400)
      .json({ error: "Role harus 'pencari' atau 'pemilik'." });
  }

  const { data, error } = await req.supabase
    .from('profiles')
    .update({ role, updated_at: new Date().toISOString() })
    .eq('id', req.user.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ profile: data });
});

// Update profile fields
router.patch('/profile', requireAuth, async (req, res) => {
  const { full_name, phone, avatar_url } = req.body;
  const updates = { updated_at: new Date().toISOString() };
  if (full_name !== undefined) updates.full_name = full_name;
  if (phone !== undefined) updates.phone = phone;
  if (avatar_url !== undefined) updates.avatar_url = avatar_url;

  const { data, error } = await req.supabase
    .from('profiles')
    .update(updates)
    .eq('id', req.user.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ profile: data });
});

export default router;
