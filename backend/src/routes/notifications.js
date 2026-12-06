import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// List notifications for current user
router.get('/', requireAuth, async (req, res) => {
  const { data, error } = await req.supabase
    .from('notifications')
    .select('*')
    .eq('user_id', req.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ data });
});

// Mark all notifications as read
router.patch('/read-all', requireAuth, async (req, res) => {
  const { error } = await req.supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', req.user.id)
    .eq('is_read', false);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.json({ message: 'Semua notifikasi ditandai sudah dibaca.' });
});

export default router;
