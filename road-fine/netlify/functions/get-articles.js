const mysql = require('mysql2/promise');

exports.handler = async function(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  let conn;
  try {
    conn = await mysql.createConnection({
      host:     process.env.DB_HOST     || '86.119.44.174',
      port:     parseInt(process.env.DB_PORT || '3306'),
      user:     process.env.DB_USER     || 'student',
      password: process.env.DB_PASSWORD || 'TmnvoH-0',
      connectTimeout: 10000
    });

    const [rows] = await conn.execute(
      'SELECT article_id, fine_amount, postal_expense FROM `student`.`articles` WHERE article_id IS NOT NULL ORDER BY article_id'
    );

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(rows)
    };
  } catch (err) {
    console.error('DB error:', err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to fetch articles', detail: err.message })
    };
  } finally {
    if (conn) await conn.end().catch(() => {});
  }
};