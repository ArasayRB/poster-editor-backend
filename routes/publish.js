import express from 'express';
import axios from 'axios';

const router = express.Router();

router.post('/facebook', async (req, res) => {
  const { pageId, message, imageUrl, accessToken } = req.body;
  try {
    const publishRes = await axios.post(`https://graph.facebook.com/${pageId}/photos`, null, {
      params: {
        url: imageUrl,
        caption: message,
        access_token: accessToken
      }
    });
    res.json(publishRes.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
