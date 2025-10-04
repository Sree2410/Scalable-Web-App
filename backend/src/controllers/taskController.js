const { pool } = require('../config/db');

exports.getTasks = async (req, res) => {
  try {
    const r = await pool.query('SELECT id, title, description, completed, user_id AS "userId", created_at AS "createdAt", updated_at AS "updatedAt" FROM tasks WHERE user_id = $1 ORDER BY created_at DESC', [req.userId]);
    res.json({ tasks: r.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const r = await pool.query('INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3) RETURNING id, title, description, completed, user_id AS "userId", created_at AS "createdAt", updated_at AS "updatedAt"', [title, description, req.userId]);
    res.status(201).json({ task: r.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, description, completed } = req.body;
    const r0 = await pool.query('SELECT user_id FROM tasks WHERE id = $1', [taskId]);
    if (!r0.rows.length) return res.status(404).json({ error: 'Not found' });
    if (r0.rows[0].user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });

    const r = await pool.query(
      'UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description), completed = COALESCE($3, completed), updated_at = now() WHERE id = $4 RETURNING id, title, description, completed, user_id AS "userId", created_at AS "createdAt", updated_at AS "updatedAt"',
      [title, description, completed, taskId]
    );
    res.json({ task: r.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const r0 = await pool.query('SELECT user_id FROM tasks WHERE id = $1', [taskId]);
    if (!r0.rows.length) return res.status(404).json({ error: 'Not found' });
    if (r0.rows[0].user_id !== req.userId) return res.status(403).json({ error: 'Forbidden' });

    await pool.query('DELETE FROM tasks WHERE id = $1', [taskId]);
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
