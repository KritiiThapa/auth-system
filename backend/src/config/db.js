import dotenv from "dotenv";
import pkg from "pg";
const { Pool } = pkg;



const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT
});

// Test connection immediately
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
      console.error('❌ Database connection FAILED:', err.message);
    } else {
      console.log('✅ Database connected successfully');
      console.log('Current database time:', res.rows[0].now);
    }
  });
  
  // Handle connection errors
  pool.on('error', (err) => {
    console.error('💥 Unexpected database error:', err);
  });
  


export default pool;