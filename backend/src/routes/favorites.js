import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// List current user's favorites
router.get('/', requireAuth, async (req, res) => {
  const { data, error } = await req.supabase
    .from('favorites')
    .select('id, created_at, kos:kos(*)')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// Add / toggle favorite
router.post('/:kosId', requireAuth, async (req, res) => {
  const { kosId } = req.params;

  const { data: existing } = await req.supabase
    .from('favorites')
    .select('id')
    .eq('user_id', req.user.id)
    .eq('kos_id', kosId)
    .maybeSingle();

  if (existing) {
    await req.supabase.from('favorites').delete().eq('id', existing.id);
    return res.json({ isFavorite: false });
  }

  const { error } = await req.supabase.from('favorites').insert({
    user_id: req.user.id,
    kos_id: kosId,
  });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(201).json({ isFavorite: true });
});

// Remove favorite
router.delete('/:kosId', requireAuth, async (req, res) => {
  const { error } = await req.supabase
    .from('favorites')
    .delete()
    .eq('user_id', req.user.id)
    .eq('kos_id', req.params.kosId);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ isFavorite: false });
});

export default router;
