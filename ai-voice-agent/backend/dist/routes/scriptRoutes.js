"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const scriptService_1 = require("../services/scriptService");
const router = express_1.default.Router();
const RECORDINGS_DIR = path_1.default.resolve(__dirname, '../../../../recordings');
if (!fs_1.default.existsSync(RECORDINGS_DIR)) {
    fs_1.default.mkdirSync(RECORDINGS_DIR, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, RECORDINGS_DIR);
    },
    filename: (req, file, cb) => {
        const ext = path_1.default.extname(file.originalname);
        cb(null, `${Date.now()}${ext}`);
    }
});
const upload = (0, multer_1.default)({ storage });
router.get('/', (req, res) => {
    res.json((0, scriptService_1.getAllScripts)());
});
router.post('/', (req, res) => {
    (0, scriptService_1.updateScript)(req.body);
    res.json({ success: true });
});
router.post('/:id/upload-audio', upload.single('audio'), (req, res) => {
    const scriptId = req.params.id;
    const script = (0, scriptService_1.getScriptById)(scriptId);
    if (!script)
        return res.status(404).json({ error: 'Script not found' });
    if (!req.file)
        return res.status(400).json({ error: 'No file uploaded' });
    script.recordingFile = req.file.filename;
    (0, scriptService_1.updateScript)(script);
    res.json({ success: true, filename: req.file.filename });
});
exports.default = router;
