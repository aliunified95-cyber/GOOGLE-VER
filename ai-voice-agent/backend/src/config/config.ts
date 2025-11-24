import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from the root .env file
dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });

export const config = {
    port: process.env.PORT || 3000,
    openaiApiKey: process.env.OPENAI_API_KEY,
    elevenLabsApiKey: process.env.ELEVENLABS_API_KEY,
    elevenLabsVoiceId: process.env.ELEVENLABS_VOICE_ID,
    appBaseUrl: process.env.APP_BASE_URL || 'http://localhost:3000',
};

export const validateConfig = () => {
    const missing = [];
    if (!config.openaiApiKey) missing.push('OPENAI_API_KEY');
    if (!config.elevenLabsApiKey) missing.push('ELEVENLABS_API_KEY');
    if (!config.elevenLabsVoiceId) missing.push('ELEVENLABS_VOICE_ID');

    if (missing.length > 0) {
        console.warn(`Missing environment variables: ${missing.join(', ')}. Some features may not work.`);
    }
};
