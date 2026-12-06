import { createUserClient, supabase } from '../config/supabase.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice(7).trim()
      : null;

    if (!token) {
      return res.status(401).json({ error: 'Token autentikasi diperlukan.' });
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return res.status(401).json({ error: 'Sesi tidak valid atau sudah kedaluwarsa.' });
    }

    const userClient = createUserClient(token);
    const { data: profile, error: profileError } = await userClient
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError && profileError.code !== 'PGRST116') {
      return res.status(500).json({ error: 'Gagal memuat profil pengguna.' });
    }

    req.accessToken = token;
    req.user = data.user;
    req.profile = profile || {
      id: data.user.id,
      email: data.user.email,
      full_name: data.user.user_metadata?.full_name || '',
      role: 'pencari',
    };
    req.supabase = userClient;

    return next();
  } catch (err) {
    return res.status(500).json({ error: 'Terjadi kesalahan autentikasi.' });
  }
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const userRole = req.profile?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: `Akses ditolak. Fitur ini khusus untuk role: ${allowedRoles.join(', ')}.`,
      });
    }
    return next();
  };
}
