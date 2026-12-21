const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Business = require('../models/Business');
const { isDemoMode, JWT_SECRET, getDemoStore } = require('../demoStore');

const generateToken = (businessId) =>
  jwt.sign({ id: businessId }, JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const register = async ({ name, email, password }) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const normalizedEmail = email.trim().toLowerCase();
    const existing = store.businesses.find((b) => b.email === normalizedEmail);
    if (existing) throw new Error('Email already registered');

    const business = {
      _id: `biz-demo-${store.nextBizId++}`,
      name: name.trim(),
      email: normalizedEmail,
      password: bcrypt.hashSync(password, 10),
      createdAt: new Date().toISOString(),
    };
    store.businesses.push(business);
    const token = generateToken(business._id);

    return {
      business: { id: business._id, name: business.name, email: business.email },
      token,
    };
  }

  const existing = await Business.findOne({ email });
  if (existing) throw new Error('Email already registered');

  const business = await Business.create({ name, email, password });
  const token = generateToken(business._id);

  return { business: { id: business._id, name: business.name, email: business.email }, token };
};

const login = async ({ email, password }) => {
  if (isDemoMode()) {
    const store = getDemoStore();
    const normalizedEmail = email.trim().toLowerCase();
    const business = store.businesses.find((b) => b.email === normalizedEmail);
    if (!business || !bcrypt.compareSync(password, business.password)) {
      throw new Error('Invalid email or password');
    }

    const token = generateToken(business._id);
    return {
      business: { id: business._id, name: business.name, email: business.email },
      token,
    };
  }

  const business = await Business.findOne({ email }).select('+password');
  if (!business || !(await business.comparePassword(password))) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken(business._id);
  return { business: { id: business._id, name: business.name, email: business.email }, token };
};

module.exports = { register, login };
