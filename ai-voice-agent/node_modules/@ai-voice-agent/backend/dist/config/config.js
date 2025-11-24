"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateConfig = exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// Load environment variables from the root .env file
dotenv_1.default.config({ path: path_1.default.resolve(__dirname, '../../../../.env') });
exports.config = {
    port: process.env.PORT || 3000,
    openaiApiKey: process.env.OPENAI_API_KEY,
    elevenLabsApiKey: process.env.ELEVENLABS_API_KEY,
    elevenLabsVoiceId: process.env.ELEVENLABS_VOICE_ID,
    appBaseUrl: process.env.APP_BASE_URL || 'http://localhost:3000',
};
const validateConfig = () => {
    const missing = [];
    if (!exports.config.openaiApiKey)
        missing.push('OPENAI_API_KEY');
    if (!exports.config.elevenLabsApiKey)
        missing.push('ELEVENLABS_API_KEY');
    if (!exports.config.elevenLabsVoiceId)
        missing.push('ELEVENLABS_VOICE_ID');
    if (missing.length > 0) {
        console.warn(`Missing environment variables: ${missing.join(', ')}. Some features may not work.`);
    }
};
exports.validateConfig = validateConfig;
