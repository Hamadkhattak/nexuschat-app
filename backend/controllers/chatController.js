const chatService = require('../services/chatService');

const getMessages = async (req, res) => {
  try {
    const messages = await chatService.getRecentMessages(req.business._id);
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const postMessage = async (req, res) => {
  try {
    const { sender, text } = req.body || {};

    if (!sender || typeof sender !== 'string' || sender.trim().length === 0) {
      return res.status(400).json({ error: 'Sender name is required' });
    }
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Message text is required' });
    }
    if (text.trim().length > 2000) {
      return res.status(400).json({ error: 'Message too long (max 2000 chars)' });
    }

    const message = await chatService.saveMessage({
      businessId: req.business._id,
      sender: sender.trim(),
      text: text.trim(),
    });

    res.status(201).json({ message });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getMessages, postMessage };
