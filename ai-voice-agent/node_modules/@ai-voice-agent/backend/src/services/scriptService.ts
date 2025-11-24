import { ScriptMapping } from '@ai-voice-agent/shared';
import { defaultScripts } from '../domain/defaultScripts';

// In-memory storage for now
let scripts: ScriptMapping[] = [...defaultScripts];

export const getAllScripts = (): ScriptMapping[] => {
    return scripts;
};

export const getScriptById = (id: string): ScriptMapping | undefined => {
    return scripts.find(s => s.id === id);
};

export const updateScript = (script: ScriptMapping): void => {
    const index = scripts.findIndex(s => s.id === script.id);
    if (index >= 0) {
        scripts[index] = script;
    } else {
        scripts.push(script);
    }
};

export const resolveScript = (scriptId: string, variables: Record<string, string | number> = {}): { text: string; recordingFile?: string } => {
    const script = getScriptById(scriptId);
    if (!script) {
        return { text: '' };
    }

    let text = script.textTemplate;
    for (const [key, value] of Object.entries(variables)) {
        text = text.replace(`{${key}}`, String(value));
    }

    return {
        text,
        recordingFile: script.recordingFile
    };
};
