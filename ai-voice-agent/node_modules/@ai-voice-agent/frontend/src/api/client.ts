import axios from 'axios';
import { CallSession, CallScenarioType, CustomerInfo, OrderDetails, ScriptMapping } from '@ai-voice-agent/shared';

const api = axios.create({
    baseURL: '/api',
});

export const createSession = async (
    scenario: CallScenarioType,
    customer: CustomerInfo,
    order: OrderDetails
): Promise<CallSession> => {
    const response = await api.post<CallSession>('/sessions', { scenario, customer, order });
    return response.data;
};

export const getSession = async (id: string): Promise<CallSession> => {
    const response = await api.get<CallSession>(`/sessions/${id}`);
    return response.data;
};

export const sendAudioTurn = async (
    sessionId: string,
    audioBlob: Blob
): Promise<{
    userText: string;
    agentText: string;
    audioUrl: string;
    updatedSession: CallSession;
}> => {
    const formData = new FormData();
    formData.append('audio', audioBlob, 'recording.wav');

    const response = await api.post(`/sessions/${sessionId}/audio-turn`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getAllScripts = async (): Promise<ScriptMapping[]> => {
    const response = await api.get<ScriptMapping[]>('/scripts');
    return response.data;
};

export const updateScript = async (script: ScriptMapping): Promise<void> => {
    await api.post('/scripts', script);
};

export const uploadScriptAudio = async (scriptId: string, file: File): Promise<void> => {
    const formData = new FormData();
    formData.append('audio', file);
    await api.post(`/scripts/${scriptId}/upload-audio`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};
