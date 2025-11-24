import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { config } from '../config/config';

const CACHE_DIR = path.resolve(__dirname, '../../../../recordings/cache');

if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
}

export const synthesize = async (text: string, language: 'ar' | 'en'): Promise<{ audioUrl: string }> => {
    const hash = crypto.createHash('md5').update(`${text}-${language}`).digest('hex');
    const fileName = `${hash}.mp3`;
    const filePath = path.join(CACHE_DIR, fileName);

    // Check cache
    if (fs.existsSync(filePath)) {
        return { audioUrl: `/recordings/cache/${fileName}` };
    }

    // Call ElevenLabs
    try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${config.elevenLabsVoiceId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'xi-api-key': config.elevenLabsApiKey || '',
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
        fs.writeFileSync(filePath, buffer);

        return { audioUrl: `/recordings/cache/${fileName}` };
    } catch (error) {
        console.error('TTS Error:', error);
        throw error;
    }
};
