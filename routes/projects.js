import express from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();
const PROJECTS_DIR = './projects';

if (!fs.existsSync(PROJECTS_DIR)) {
  fs.mkdirSync(PROJECTS_DIR);
}

router.post('/save', (req, res) => {
  const { name, data } = req.body;
  fs.writeFileSync(path.join(PROJECTS_DIR, name + '.json'), JSON.stringify(data, null, 2));
  res.json({ success: true });
});

router.get('/:name', (req, res) => {
  const filePath = path.join(PROJECTS_DIR, req.params.name + '.json');
  if (!fs.existsSync(filePath)) return res.status(404).json({ error: 'Not found' });
  const data = fs.readFileSync(filePath);
  res.json(JSON.parse(data));
});

export default router;
