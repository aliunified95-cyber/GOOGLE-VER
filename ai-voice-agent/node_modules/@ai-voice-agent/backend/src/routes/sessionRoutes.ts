import express from 'express';
import multer from 'multer';
import { createSession, getSession, updateSession } from '../services/sessionService';
import { transcribeAudio } from '../services/whisperService';
import { decideNextStep } from '../services/llmService';
import { resolveScript } from '../services/scriptService';
import { synthesize } from '../services/ttsService';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/', (req, res) => {
    const { scenario, customer, order } = req.body;
    const session = createSession(scenario, customer, order);
    res.json(session);
});

router.get('/:id', (req, res) => {
    const session = getSession(req.params.id);
    if (!session) return res.status(404).json({ error: 'Session not found' });
    res.json(session);
});

router.post('/:id/audio-turn', upload.single('audio'), async (req, res) => {
    const session = getSession(req.params.id);
    if (!session) return res.status(404).json({ error: 'Session not found' });
    if (!req.file) return res.status(400).json({ error: 'No audio file' });

    try {
        const { text, language } = await transcribeAudio(req.file.buffer);
        const decision = await decideNextStep(session, text);

        updateSession(session.id, {
            status: decision.nextStatus,
            ...decision.slotUpdates
        });

        let audioUrl = '';
        let responseText = '';

        if (decision.scriptId) {
            const script = resolveScript(decision.scriptId, {});
            responseText = script.text;
            if (script.recordingFile) {
                audioUrl = `/recordings/${script.recordingFile}`;
            } else {
                const tts = await synthesize(responseText, decision.language);
                audioUrl = tts.audioUrl;
            }
        } else {
            responseText = decision.nextText;
            const tts = await synthesize(responseText, decision.language);
            audioUrl = tts.audioUrl;
        }

        res.json({
            userText: text,
            agentText: responseText,
            audioUrl,
            updatedSession: getSession(session.id)
        });

    } catch (error) {
        console.error('Error processing audio turn:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;
