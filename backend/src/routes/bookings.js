import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// List bookings (seeker sees own bookings, owner sees incoming requests for their kos)
router.get('/', requireAuth, async (req, res) => {
  const isOwner = req.profile?.role === 'pemilik';
  const filterCol = isOwner ? 'owner_id' : 'seeker_id';

  let query = req.supabase
    .from('bookings')
    .select('*, kos:kos(id, name, address, price, image_url)')
    .eq(filterCol, req.user.id)
    .order('created_at', { ascending: false });

  if (req.query.status) {
    query = query.eq('status', req.query.status);
  }

  const { data, error } = await query;
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// Create a booking + payment record + notifications
router.post('/', requireAuth, async (req, res) => {
  const {
    kos_id,
    check_in_date,
    duration_months = 1,
    guest_name,
    guest_phone,
    notes = '',
    payment_type = 'dp',
    payment_method = 'Virtual Account BCA',
    amount_paid,
  } = req.body;

  if (!kos_id || !check_in_date || !guest_name || !guest_phone || amount_paid === undefined) {
    return res.status(400).json({
      error: 'kos_id, tanggal masuk, nama pemesan, nomor HP, dan nominal wajib diisi.',
    });
  }

  const { data: kos, error: kosErr } = await req.supabase
    .from('kos')
    .select('id, name, owner_id')
    .eq('id', kos_id)
    .single();

  if (kosErr || !kos) {
    return res.status(404).json({ error: 'Kos tidak ditemukan.' });
  }

  const transactionCode = `KF-${new Date()
    .toISOString()
    .slice(2, 10)
    .replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

  const { data, error } = await req.supabase
    .from('bookings')
    .insert({
      transaction_code: transactionCode,
      kos_id: kos.id,
      seeker_id: req.user.id,
      owner_id: kos.owner_id,
      check_in_date,
      duration_months: Number(duration_months),
      guest_name,
      guest_phone,
      notes,
      payment_type,
      payment_method,
      amount_paid: Number(amount_paid),
      status: 'Menunggu',
    })
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  await req.supabase.from('notifications').insert([
    {
      user_id: req.user.id,
      title: 'Pembayaran berhasil',
      body: `Booking ${kos.name} (${transactionCode}) telah diteruskan ke pemilik kos.`,
      category: 'Pembayaran',
    },
    {
      user_id: kos.owner_id,
      title: 'Permintaan booking baru',
      body: `${guest_name} mengajukan booking untuk ${kos.name}.`,
      category: 'Pemesanan',
    },
  ]);

  return res.status(201).json({ data });
});

// Owner accepts or rejects a booking
router.patch('/:id/status', requireAuth, requireRole('pemilik'), async (req, res) => {
  const { status } = req.body;
  if (!['Diterima', 'Ditolak'].includes(status)) {
    return res.status(400).json({ error: "Status harus 'Diterima' atau 'Ditolak'." });
  }

  const { data, error } = await req.supabase
    .from('bookings')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', req.params.id)
    .eq('owner_id', req.user.id)
    .select('*, kos:kos(name)')
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  await req.supabase.from('notifications').insert({
    user_id: data.seeker_id,
    title: status === 'Diterima' ? 'Pemesanan dikonfirmasi' : 'Pemesanan ditolak',
    body:
      status === 'Diterima'
        ? `Pengajuan sewa untuk ${data.kos?.name || 'kos'} telah diterima pemilik.`
        : `Maaf, pengajuan sewa untuk ${data.kos?.name || 'kos'} ditolak pemilik.`,
    category: 'Pemesanan',
  });

  return res.json({ data });
});

export default router;
