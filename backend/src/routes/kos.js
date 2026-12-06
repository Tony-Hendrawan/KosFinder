import { Router } from 'express';
import { supabase } from '../config/supabase.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// List / Search / Filter Kos (public)
router.get('/', async (req, res) => {
  const { q, type, maxPrice, maxDistance, status, sort } = req.query;

  let query = supabase.from('kos').select('*');

  if (q) {
    query = query.or(`name.ilike.%${q}%,address.ilike.%${q}%`);
  }
  if (type && ['Putra', 'Putri', 'Campur'].includes(type)) {
    query = query.eq('type', type);
  }
  if (status && ['Tersedia', 'Terbatas', 'Penuh'].includes(status)) {
    query = query.eq('status', status);
  }
  if (maxPrice && !Number.isNaN(Number(maxPrice))) {
    query = query.lte('price', Number(maxPrice));
  }
  if (maxDistance && !Number.isNaN(Number(maxDistance))) {
    query = query.lte('distance_km', Number(maxDistance));
  }

  if (sort === 'price_asc') {
    query = query.order('price', { ascending: true });
  } else if (sort === 'distance_asc') {
    query = query.order('distance_km', { ascending: true });
  } else {
    query = query.order('created_at', { ascending: false });
  }

  const { data, error } = await query;
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// List Kos owned by current Pemilik Kos
router.get('/owner/mine', requireAuth, requireRole('pemilik'), async (req, res) => {
  const { status } = req.query;
  let query = req.supabase
    .from('kos')
    .select('*')
    .eq('owner_id', req.user.id)
    .order('created_at', { ascending: false });

  if (status && ['Tersedia', 'Terbatas', 'Penuh'].includes(status)) {
    query = query.eq('status', status);
  }

  const { data, error } = await query;
  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// Get single Kos detail
router.get('/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('kos')
    .select('*, owner:profiles!kos_owner_id_fkey(id, full_name, phone, is_verified)')
    .eq('id', req.params.id)
    .single();

  if (error) {
    return res.status(404).json({ error: 'Kos tidak ditemukan.' });
  }

  return res.json({ data });
});

// Create Kos (Pemilik only)
router.post('/', requireAuth, requireRole('pemilik'), async (req, res) => {
  const {
    name,
    address,
    price,
    type = 'Putri',
    distance_km = 1.0,
    facilities = [],
    description = '',
    total_rooms = 10,
    available_rooms = 5,
    status = 'Tersedia',
    image_url = null,
  } = req.body;

  if (!name || !address || price === undefined) {
    return res.status(400).json({
      error: 'Nama kos, alamat, dan harga wajib diisi.',
    });
  }

  const { data, error } = await req.supabase
    .from('kos')
    .insert({
      owner_id: req.user.id,
      name,
      address,
      price: Number(price),
      type,
      distance_km: Number(distance_km),
      facilities: Array.isArray(facilities) ? facilities : [],
      description,
      total_rooms: Number(total_rooms),
      available_rooms: Number(available_rooms),
      status,
      image_url,
    })
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(201).json({ data });
});

// Update Kos (Owner only)
router.patch('/:id', requireAuth, requireRole('pemilik'), async (req, res) => {
  const allowedFields = [
    'name',
    'address',
    'price',
    'type',
    'distance_km',
    'facilities',
    'description',
    'total_rooms',
    'available_rooms',
    'status',
    'image_url',
  ];

  const updates = { updated_at: new Date().toISOString() };
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const { data, error } = await req.supabase
    .from('kos')
    .update(updates)
    .eq('id', req.params.id)
    .eq('owner_id', req.user.id)
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// Delete Kos (Owner only)
router.delete('/:id', requireAuth, requireRole('pemilik'), async (req, res) => {
  const { error } = await req.supabase
    .from('kos')
    .delete()
    .eq('id', req.params.id)
    .eq('owner_id', req.user.id);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ message: 'Data kos berhasil dihapus.' });
});

export default router;
