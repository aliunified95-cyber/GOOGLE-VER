import { CallSession, CallScenarioType, CustomerInfo, OrderDetails } from '@ai-voice-agent/shared';
import { v4 as uuidv4 } from 'uuid';

const sessions: Record<string, CallSession> = {};

export const createSession = (
    scenario: CallScenarioType,
    customer: CustomerInfo,
    order: OrderDetails
): CallSession => {
    const id = uuidv4();
    const session: CallSession = {
        id,
        scenario,
        customer,
        order,
        status: 'NOT_STARTED',
        createdAt: new Date().toISOString(),
        lastUpdateAt: new Date().toISOString(),
    };
    sessions[id] = session;
    return session;
};

export const getSession = (id: string): CallSession | undefined => {
    return sessions[id];
};

export const updateSession = (id: string, updates: Partial<CallSession>): CallSession | undefined => {
    const session = sessions[id];
    if (!session) return undefined;

    const updatedSession = {
        ...session,
        ...updates,
        lastUpdateAt: new Date().toISOString(),
    };
    sessions[id] = updatedSession;
    return updatedSession;
};
