"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decideNextStep = void 0;
const openai_1 = __importDefault(require("openai"));
const config_1 = require("../config/config");
const scriptService_1 = require("./scriptService");
const openai = new openai_1.default({
    apiKey: config_1.config.openaiApiKey,
});
const SYSTEM_PROMPT = `
You are Jassim, a digital sales agent for Zain Bahrain.
Your goal is to guide the customer through a sales process or a link reminder.
You speak Bahraini Arabic (primary) or English (if customer prefers).

Current State Machine:
- IN_GREETING: Introduce yourself.
- AUTHENTICATING: Ask for Name and CPR.
- CONFIRMING_ORDER: State order details, ask for confirmation.
- CREDIT_CHECK: Check eligibility (simulated).
- PRESENTING_OPTIONS: Offer credit options.
- SENDING_EKYC: Send link.
- WAITING_EKYC_COMPLETION: Wait or remind.
- CALL_BACK_SCHEDULED: If customer is busy.
- ENDED: Closing.

Output JSON format:
{
  "intent": "string",
  "language": "ar" | "en",
  "nextStatus": "CallStatus",
  "scriptId": "string" | null,
  "dynamicText": "string" | null,
  "slotUpdates": object | null
}
`;
const decideNextStep = async (session, userText) => {
    // Construct context
    const context = `
    Scenario: ${session.scenario}
    Current Status: ${session.status}
    Customer: ${JSON.stringify(session.customer)}
    Order: ${JSON.stringify(session.order)}
    User said: "${userText}"
    Available Scripts: ${JSON.stringify((0, scriptService_1.getAllScripts)().map(s => s.id))}
  `;
    const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: context },
        ],
        response_format: { type: 'json_object' },
    });
    const content = response.choices[0].message.content;
    if (!content)
        throw new Error('No LLM response');
    const decision = JSON.parse(content);
    return {
        nextText: decision.dynamicText || '',
        nextStatus: decision.nextStatus,
        scriptId: decision.scriptId,
        slotUpdates: decision.slotUpdates,
        language: decision.language,
    };
};
exports.decideNextStep = decideNextStep;
