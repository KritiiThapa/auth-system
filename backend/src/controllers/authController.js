// src/controllers/authController.js
import pool from '../config/db.js';
import { hashPassword, verifyPassword } from '../utils/hash.js';

export const signup = async (req, res) => {

  try {
    console.log(req.body);
    const { name, username, email, password, locality_id } = req.body;
    if (!name || !username || !email || !password || !locality_id)
      return res.status(400).json({ error: 'Missing fields' });

    // Optional: check existing user
    const exists = await pool.query('SELECT id FROM users WHERE username=$1 OR email=$2', [username, email]);
    if (exists.rows.length>0) return res.status(409).json({ error: 'Username or email already exists' });

    const hashed = await hashPassword(password);
    const query = `
      INSERT INTO users (name, username, email, password_hash, locality_id)
      VALUES ($1,$2,$3,$4,$5)
      RETURNING id, name, username, email, locality_id
    `;
    const { rows } = await pool.query(query, [name, username, email, hashed, locality_id]);
    res.status(201).json({ message: 'User created', user: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;
    if (!usernameOrEmail || !password) return res.status(400).json({ error: 'Missing credentials' });

    const result = await pool.query(
      'SELECT * FROM users WHERE username=$1 OR email=$1',
      [usernameOrEmail]
    );

    if (!result.rows.length) return res.status(404).json({ error: 'User not found' });

    const user = result.rows[0];
    const ok = await verifyPassword(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

    // OPTIONAL: set last_login
    await pool.query('UPDATE users SET last_login = NOW() WHERE id = $1', [user.id]);

    // Don't return password_hash
    const { password_hash, ...safeUser } = user;
    res.json({ message: 'Login success', user: safeUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};


