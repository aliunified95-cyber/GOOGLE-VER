import OpenAI from 'openai';
import fs from 'fs';
import { config } from '../config/config';

const openai = new OpenAI({
    apiKey: config.openaiApiKey,
});

export const transcribeAudio = async (audioBuffer: Buffer): Promise<{ text: string; language: string; confidence: number }> => {
    const tempFilePath = `temp_${Date.now()}.wav`;
    fs.writeFileSync(tempFilePath, audioBuffer);

    try {
        const response = await openai.audio.transcriptions.create({
            file: fs.createReadStream(tempFilePath),
            model: 'whisper-1',
            response_format: 'verbose_json',
        });

        return {
            text: response.text,
            language: response.language || 'en',
            confidence: 1.0,
        };
    } catch (error) {
        console.error('Whisper API error:', error);
        throw error;
    } finally {
        if (fs.existsSync(tempFilePath)) {
            fs.unlinkSync(tempFilePath);
        }
    }
};
