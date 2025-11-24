"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transcribeAudio = void 0;
const openai_1 = __importDefault(require("openai"));
const fs_1 = __importDefault(require("fs"));
const config_1 = require("../config/config");
const openai = new openai_1.default({
    apiKey: config_1.config.openaiApiKey,
});
const transcribeAudio = async (audioBuffer) => {
    const tempFilePath = `temp_${Date.now()}.wav`;
    fs_1.default.writeFileSync(tempFilePath, audioBuffer);
    try {
        const response = await openai.audio.transcriptions.create({
            file: fs_1.default.createReadStream(tempFilePath),
            model: 'whisper-1',
            response_format: 'verbose_json',
        });
        return {
            text: response.text,
            language: response.language || 'en',
            confidence: 1.0,
        };
    }
    catch (error) {
        console.error('Whisper API error:', error);
        throw error;
    }
    finally {
        if (fs_1.default.existsSync(tempFilePath)) {
            fs_1.default.unlinkSync(tempFilePath);
        }
    }
};
exports.transcribeAudio = transcribeAudio;
