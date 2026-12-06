import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// List conversations for current user (grouped by partner)
router.get('/conversations', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { data, error } = await req.supabase
    .from('messages')
    .select(
      '*, sender:profiles!messages_sender_id_fkey(id, full_name, role), receiver:profiles!messages_receiver_id_fkey(id, full_name, role), kos:kos(id, name)'
    )
    .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
    .order('created_at', { ascending: false });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  const map = new Map();
  for (const msg of data || []) {
    const isSender = msg.sender_id === userId;
    const partner = isSender ? msg.receiver : msg.sender;
    if (!partner) continue;

    if (!map.has(partner.id)) {
      map.set(partner.id, {
        partner,
        kos: msg.kos || null,
        lastMessage: msg.content,
        lastMessageAt: msg.created_at,
        unreadCount: !isSender && !msg.is_read ? 1 : 0,
      });
    } else if (!isSender && !msg.is_read) {
      map.get(partner.id).unreadCount += 1;
    }
  }

  return res.json({ data: Array.from(map.values()) });
});

// Get chat messages with a specific partner
router.get('/:partnerId', requireAuth, async (req, res) => {
  const userId = req.user.id;
  const { partnerId } = req.params;

  const { data, error } = await req.supabase
    .from('messages')
    .select('*')
    .or(
      `and(sender_id.eq.${userId},receiver_id.eq.${partnerId}),and(sender_id.eq.${partnerId},receiver_id.eq.${userId})`
    )
    .order('created_at', { ascending: true });

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  await req.supabase
    .from('messages')
    .update({ is_read: true })
    .eq('sender_id', partnerId)
    .eq('receiver_id', userId)
    .eq('is_read', false);

  return res.json({ data });
});

// Send a message
router.post('/', requireAuth, async (req, res) => {
  const { receiver_id, kos_id = null, content } = req.body;
  if (!receiver_id || !content?.trim()) {
    return res.status(400).json({ error: 'Penerima dan isi pesan wajib diisi.' });
  }

  const { data, error } = await req.supabase
    .from('messages')
    .insert({
      sender_id: req.user.id,
      receiver_id,
      kos_id,
      content: content.trim(),
    })
    .select()
    .single();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  return res.status(201).json({ data });
});

export default router;
