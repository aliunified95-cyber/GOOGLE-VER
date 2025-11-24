"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("multer"));
const sessionService_1 = require("../services/sessionService");
const whisperService_1 = require("../services/whisperService");
const llmService_1 = require("../services/llmService");
const scriptService_1 = require("../services/scriptService");
const ttsService_1 = require("../services/ttsService");
const router = express_1.default.Router();
const upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage() });
router.post('/', (req, res) => {
    const { scenario, customer, order } = req.body;
    const session = (0, sessionService_1.createSession)(scenario, customer, order);
    res.json(session);
});
router.get('/:id', (req, res) => {
    const session = (0, sessionService_1.getSession)(req.params.id);
    if (!session)
        return res.status(404).json({ error: 'Session not found' });
    res.json(session);
});
router.post('/:id/audio-turn', upload.single('audio'), async (req, res) => {
    const session = (0, sessionService_1.getSession)(req.params.id);
    if (!session)
        return res.status(404).json({ error: 'Session not found' });
    if (!req.file)
        return res.status(400).json({ error: 'No audio file' });
    try {
        const { text, language } = await (0, whisperService_1.transcribeAudio)(req.file.buffer);
        const decision = await (0, llmService_1.decideNextStep)(session, text);
        (0, sessionService_1.updateSession)(session.id, {
            status: decision.nextStatus,
            ...decision.slotUpdates
        });
        let audioUrl = '';
        let responseText = '';
        if (decision.scriptId) {
            const script = (0, scriptService_1.resolveScript)(decision.scriptId, {});
            responseText = script.text;
            if (script.recordingFile) {
                audioUrl = `/recordings/${script.recordingFile}`;
            }
            else {
                const tts = await (0, ttsService_1.synthesize)(responseText, decision.language);
                audioUrl = tts.audioUrl;
            }
        }
        else {
            responseText = decision.nextText;
            const tts = await (0, ttsService_1.synthesize)(responseText, decision.language);
            audioUrl = tts.audioUrl;
        }
        res.json({
            userText: text,
            agentText: responseText,
            audioUrl,
            updatedSession: (0, sessionService_1.getSession)(session.id)
        });
    }
    catch (error) {
        console.error('Error processing audio turn:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.default = router;
