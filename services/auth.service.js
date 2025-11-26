// src/services/auth.service.js
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES = '7d';

async function register(email, password) {
    const existing = await User.findOne({ email });
    if (existing) throw new Error("Email already used");

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({ email, password: hashed });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    return { token, user: { email: user.email, id: user._id } };
}

async function login(email, password) {
    const user = await User.findOne({ email });
    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid credentials");

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    return { token, user: { email: user.email, id: user._id } };
}

export default { register, login };
