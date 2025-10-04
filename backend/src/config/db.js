const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // For Supabase, you may need to set ssl: { rejectUnauthorized: false } in some environments
  // ssl: { rejectUnauthorized: false },
});

module.exports = { pool };
