"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.synthesize = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const config_1 = require("../config/config");
const CACHE_DIR = path_1.default.resolve(__dirname, '../../../../recordings/cache');
if (!fs_1.default.existsSync(CACHE_DIR)) {
    fs_1.default.mkdirSync(CACHE_DIR, { recursive: true });
}
const synthesize = async (text, language) => {
    const hash = crypto_1.default.createHash('md5').update(`${text}-${language}`).digest('hex');
    const fileName = `${hash}.mp3`;
    const filePath = path_1.default.join(CACHE_DIR, fileName);
    // Check cache
    if (fs_1.default.existsSync(filePath)) {
        return { audioUrl: `/recordings/cache/${fileName}` };
    }
    // Call ElevenLabs
    try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config_1.config.elevenLabsVoiceId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'xi-api-key': config_1.config.elevenLabsApiKey || '',
            },
            body: JSON.stringify({
                text,
                model_id: 'eleven_multilingual_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                },
            }),
        });
        if (!response.ok) {
            throw new Error(`ElevenLabs API error: ${response.statusText}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs_1.default.writeFileSync(filePath, buffer);
        return { audioUrl: `/recordings/cache/${fileName}` };
    }
    catch (error) {
        console.error('TTS Error:', error);
        throw error;
    }
};
exports.synthesize = synthesize;
