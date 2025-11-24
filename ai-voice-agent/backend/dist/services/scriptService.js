"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveScript = exports.updateScript = exports.getScriptById = exports.getAllScripts = void 0;
const defaultScripts_1 = require("../domain/defaultScripts");
// In-memory storage for now
let scripts = [...defaultScripts_1.defaultScripts];
const getAllScripts = () => {
    return scripts;
};
exports.getAllScripts = getAllScripts;
const getScriptById = (id) => {
    return scripts.find(s => s.id === id);
};
exports.getScriptById = getScriptById;
const updateScript = (script) => {
    const index = scripts.findIndex(s => s.id === script.id);
    if (index >= 0) {
        scripts[index] = script;
    }
    else {
        scripts.push(script);
    }
};
exports.updateScript = updateScript;
const resolveScript = (scriptId, variables = {}) => {
    const script = (0, exports.getScriptById)(scriptId);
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
exports.resolveScript = resolveScript;
