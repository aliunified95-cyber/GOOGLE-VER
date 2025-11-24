import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { getSession, sendAudioTurn } from '../api/client';
import { CallSession } from '@ai-voice-agent/shared';
import { Mic, Square } from 'lucide-react';

const SessionView = () => {
    const { id } = useParams<{ id: string }>();
    const [session, setSession] = useState<CallSession | null>(null);
    const [transcript, setTranscript] = useState<{ role: 'user' | 'agent'; text: string }[]>([]);
    const [isRecording, setIsRecording] = useState(false);
    const [processing, setProcessing] = useState(false);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    useEffect(() => {
        if (id) {
            getSession(id).then(setSession).catch(console.error);
        }
    }, [id]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data);
                }
            };

            mediaRecorder.onstop = async () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
                await handleAudioUpload(blob);
            };

            mediaRecorder.start();
            setIsRecording(true);
        } catch (err) {
            console.error('Error accessing microphone:', err);
            alert('Error accessing microphone');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    };

    const handleAudioUpload = async (blob: Blob) => {
        if (!id) return;
        setProcessing(true);
        try {
            const result = await sendAudioTurn(id, blob);

            setTranscript(prev => [
                ...prev,
                { role: 'user', text: result.userText },
                { role: 'agent', text: result.agentText }
            ]);

            setSession(result.updatedSession);

            if (result.audioUrl) {
                const audio = new Audio(result.audioUrl);
                audio.play().catch(e => console.error('Audio play error:', e));
            }
        } catch (error) {
            console.error('Error processing turn:', error);
        } finally {
            setProcessing(false);
        }
    };

    if (!session) return <div className="p-10 text-center">Loading session...</div>;

    return (
        <div className="max-w-3xl mx-auto bg-white shadow sm:rounded-lg p-6">
            <div className="mb-6 border-b pb-4">
                <h2 className="text-2xl font-bold text-gray-900">Call Session</h2>
                <div className="flex justify-between mt-2">
                    <p className="text-sm text-gray-500">Status: <span className="font-medium text-gray-900">{session.status}</span></p>
                    <p className="text-sm text-gray-500">Scenario: <span className="font-medium text-gray-900">{session.scenario}</span></p>
                </div>
            </div>

            <div className="h-96 overflow-y-auto mb-6 border rounded-lg p-4 bg-gray-50 space-y-4">
                {transcript.length === 0 && <p className="text-center text-gray-400 mt-10">Start speaking to begin the conversation.</p>}
                {transcript.map((t, i) => (
                    <div key={i} className={`flex ${t.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs p-3 rounded-lg ${t.role === 'user' ? 'bg-indigo-100 text-indigo-900' : 'bg-white border text-gray-900 shadow-sm'}`}>
                            <p className="text-xs font-bold mb-1 text-gray-500 uppercase">{t.role === 'user' ? 'You' : 'Agent'}</p>
                            <p>{t.text}</p>
                        </div>
                    </div>
                ))}
                {processing && (
                    <div className="flex justify-start">
                        <div className="bg-gray-100 p-3 rounded-lg animate-pulse">
                            <p className="text-sm text-gray-500 italic">Agent is thinking...</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex flex-col items-center">
                <button
                    onMouseDown={startRecording}
                    onMouseUp={stopRecording}
                    onTouchStart={startRecording}
                    onTouchEnd={stopRecording}
                    disabled={processing}
                    className={`p-6 rounded-full shadow-lg transition-all transform active:scale-95 ${isRecording ? 'bg-red-600 hover:bg-red-700 ring-4 ring-red-300' : 'bg-indigo-600 hover:bg-indigo-700'
                        } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {isRecording ? <Square className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                </button>
                <p className="mt-4 text-sm text-gray-500 font-medium">
                    {isRecording ? 'Recording... Release to send' : 'Hold button to speak'}
                </p>
            </div>
        </div>
    );
};

export default SessionView;
