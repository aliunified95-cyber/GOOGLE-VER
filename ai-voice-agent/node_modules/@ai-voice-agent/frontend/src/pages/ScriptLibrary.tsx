import React, { useState, useEffect } from 'react';
import { getAllScripts, uploadScriptAudio } from '../api/client';
import { ScriptMapping } from '@ai-voice-agent/shared';
import { Play, Upload } from 'lucide-react';

const ScriptLibrary = () => {
    const [scripts, setScripts] = useState<ScriptMapping[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadScripts();
    }, []);

    const loadScripts = async () => {
        try {
            const data = await getAllScripts();
            setScripts(data);
        } catch (error) {
            console.error('Error loading scripts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (scriptId: string, file: File) => {
        try {
            await uploadScriptAudio(scriptId, file);
            await loadScripts(); // Refresh
        } catch (error) {
            console.error('Error uploading audio:', error);
            alert('Upload failed');
        }
    };

    const playAudio = (filename: string) => {
        const audio = new Audio(`/recordings/${filename}`);
        audio.play();
    };

    if (loading) return <div>Loading scripts...</div>;

    return (
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
            <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">Script Library</h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">Manage pre-recorded phrases.</p>
            </div>
            <div className="border-t border-gray-200">
                <ul className="divide-y divide-gray-200">
                    {scripts.map((script) => (
                        <li key={script.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-medium text-indigo-600 truncate">{script.id}</h4>
                                    <p className="text-sm text-gray-500">{script.textTemplate}</p>
                                    <div className="mt-1 flex items-center text-xs text-gray-400 space-x-2">
                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                            {script.language}
                                        </span>
                                        <span>{script.category}</span>
                                    </div>
                                </div>
                                <div className="ml-4 flex-shrink-0 flex items-center space-x-4">
                                    {script.recordingFile ? (
                                        <button
                                            onClick={() => playAudio(script.recordingFile!)}
                                            className="text-indigo-600 hover:text-indigo-900"
                                            title="Play Recording"
                                        >
                                            <Play className="h-5 w-5" />
                                        </button>
                                    ) : (
                                        <span className="text-xs text-gray-400">No Audio</span>
                                    )}

                                    <label className="cursor-pointer text-gray-400 hover:text-gray-600">
                                        <Upload className="h-5 w-5" />
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="audio/*"
                                            onChange={(e) => {
                                                if (e.target.files?.[0]) {
                                                    handleUpload(script.id, e.target.files[0]);
                                                }
                                            }}
                                        />
                                    </label>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ScriptLibrary;
