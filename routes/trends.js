import express from 'express';
import axios from 'axios';
import xml2js from 'xml2js';

const router = express.Router();

router.get('/google/daily', async (req, res) => {
  try {
    const rss = await axios.get('https://trends.google.com/trends/trendingsearches/daily/rss?geo=US');
    xml2js.parseString(rss.data, (err, result) => {
      if (err) return res.status(500).json({ error: 'Parse error' });
      const items = result.rss.channel[0].item.map(i => ({
        title: i.title[0],
        traffic: i['ht:approx_traffic'] ? i['ht:approx_traffic'][0] : null
      }));
      res.json(items);
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
