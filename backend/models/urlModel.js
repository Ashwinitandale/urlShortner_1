const db = require('../db');

const createUrl = async (original_url, short_code) => {
  const result = await db.query(
    `INSERT INTO urls (original_url, short_code)
     VALUES ($1, $2) RETURNING *`,
    [original_url, short_code]
  );
  return result.rows[0];
};

const getUrlByCode = async (code) => {
  const result = await db.query(
    `SELECT * FROM urls WHERE short_code=$1`,
    [code]
  );
  return result.rows[0];
};

const incrementClicks = async (code) => {
  await db.query(
    `UPDATE urls SET clicks = clicks + 1 WHERE short_code=$1`,
    [code]
  );
};

module.exports = { createUrl, getUrlByCode, incrementClicks };