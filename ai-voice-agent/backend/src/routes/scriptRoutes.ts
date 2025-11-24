import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { getAllScripts, updateScript, getScriptById } from '../services/scriptService';

const router = express.Router();
const RECORDINGS_DIR = path.resolve(__dirname, '../../../../recordings');

if (!fs.existsSync(RECORDINGS_DIR)) {
    fs.mkdirSync(RECORDINGS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, RECORDINGS_DIR);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${Date.now()}${ext}`);
    }
});

const upload = multer({ storage });

router.get('/', (req, res) => {
    res.json(getAllScripts());
});

router.post('/', (req, res) => {
    updateScript(req.body);
    res.json({ success: true });
});

router.post('/:id/upload-audio', upload.single('audio'), (req, res) => {
    const scriptId = req.params.id;
    const script = getScriptById(scriptId);

    if (!script) return res.status(404).json({ error: 'Script not found' });
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    script.recordingFile = req.file.filename;
    updateScript(script);

    res.json({ success: true, filename: req.file.filename });
});

export default router;
