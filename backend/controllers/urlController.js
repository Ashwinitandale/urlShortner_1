const { createUrl, getUrlByCode, incrementClicks } = require('../models/urlModel');
const generateCode = require('../utils/generateCode');

exports.shortenUrl = async (req, res) => {
  const { url } = req.body;

  // if (!url || !url.startsWith('http')) {
  //   return res.status(400).json({ error: 'Invalid URL' });
  // }

  const shortCode = await generateCode();
  const data = await createUrl(url, shortCode);

  res.json({
    shortUrl: `http://localhost:5000/${data.short_code}`,
  });
};

exports.redirectUrl = async (req, res) => {
  const { code } = req.params;

  const data = await getUrlByCode(code);

  if (!data) return res.status(404).send('Not found');

  await incrementClicks(code);
  if (!data.original_url.startsWith('http')) {
    data.original_url = 'http://' + data.original_url;
  }
  res.redirect(data.original_url);
};