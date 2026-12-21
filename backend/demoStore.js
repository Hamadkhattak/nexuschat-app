const bcrypt = require('bcryptjs');

const isDemoMode = () => !process.env.MONGODB_URI;

const JWT_SECRET =
  process.env.JWT_SECRET || 'nexuschat-portfolio-demo-secret-2026';

const now = Date.now();
const minsAgo = (m) => new Date(now - m * 60000).toISOString();

function getDemoStore() {
  if (!globalThis.__nexusChatDemo) {
    globalThis.__nexusChatDemo = {
      businesses: [
        {
          _id: 'biz-demo-1',
          name: 'Acme Support',
          email: 'demo@nexuschat.io',
          password: bcrypt.hashSync('demo1234', 10),
          createdAt: minsAgo(120),
        },
        {
          _id: 'biz-demo-2',
          name: 'Nebula Labs',
          email: 'nebula@nexuschat.io',
          password: bcrypt.hashSync('demo1234', 10),
          createdAt: minsAgo(90),
        },
      ],
      messages: [
        {
          _id: 'msg-demo-1',
          businessId: 'biz-demo-1',
          sender: 'Sarah (Support)',
          text: 'Welcome to the Acme Support isolated workspace room! Only users authenticated with Acme Support JWT can see these messages.',
          createdAt: minsAgo(18),
        },
        {
          _id: 'msg-demo-2',
          businessId: 'biz-demo-1',
          sender: 'Alex',
          text: 'Hey team, just testing the real-time room messaging flow before our release.',
          createdAt: minsAgo(12),
        },
        {
          _id: 'msg-demo-3',
          businessId: 'biz-demo-1',
          sender: 'Hammad',
          text: 'Looks super crisp! Try registering a second business (or login as nebula@nexuschat.io / demo1234) to confirm tenant isolation.',
          createdAt: minsAgo(5),
        },
        {
          _id: 'msg-demo-4',
          businessId: 'biz-demo-2',
          sender: 'Nebula Bot',
          text: 'This is Nebula Labs — completely isolated from Acme Support!',
          createdAt: minsAgo(10),
        },
      ],
      nextBizId: 3,
      nextMsgId: 5,
    };
  }
  return globalThis.__nexusChatDemo;
}

module.exports = { isDemoMode, JWT_SECRET, getDemoStore };
