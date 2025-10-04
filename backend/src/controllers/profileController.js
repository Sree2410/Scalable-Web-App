const { pool } = require('../config/db');

exports.getProfile = async (req, res) => {
  try {
    const r = await pool.query('SELECT id, email, name, created_at AS "createdAt" FROM users WHERE id = $1', [req.userId]);
    if (!r.rows.length) return res.status(404).json({ error: 'User not found' });
    res.json({ user: r.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (email) {
      const exists = await pool.query('SELECT id FROM users WHERE email = $1 AND id != $2', [email, req.userId]);
      if (exists.rows.length) return res.status(400).json({ error: 'Email already in use' });
    }

    const r = await pool.query('UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), updated_at = now() WHERE id = $3 RETURNING id, email, name', [name, email, req.userId]);
    res.json({ user: r.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
