const Message = require('../models/Message');
const { isDemoMode, getDemoStore } = require('../demoStore');

const saveMessage = async ({ businessId, sender, text }) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const message = {
      _id: `msg-demo-${store.nextMsgId++}`,
      businessId: String(businessId),
      sender,
      text,
      createdAt: new Date().toISOString(),
    };
    store.messages.push(message);
    return message;
  }

  const message = await Message.create({ businessId, sender, text });
  return message;
};

const getRecentMessages = async (businessId, limit = 50) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const filtered = store.messages.filter(
      (m) => String(m.businessId) === String(businessId)
    );
    return filtered.slice(-limit);
  }

  const messages = await Message.find({ businessId })
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();
  return messages.reverse();
};

module.exports = { saveMessage, getRecentMessages };
