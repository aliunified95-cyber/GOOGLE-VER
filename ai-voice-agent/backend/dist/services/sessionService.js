"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSession = exports.getSession = exports.createSession = void 0;
const uuid_1 = require("uuid");
const sessions = {};
const createSession = (scenario, customer, order) => {
    const id = (0, uuid_1.v4)();
    const session = {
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
exports.createSession = createSession;
const getSession = (id) => {
    return sessions[id];
};
exports.getSession = getSession;
const updateSession = (id, updates) => {
    const session = sessions[id];
    if (!session)
        return undefined;
    const updatedSession = {
        ...session,
        ...updates,
        lastUpdateAt: new Date().toISOString(),
    };
    sessions[id] = updatedSession;
    return updatedSession;
};
exports.updateSession = updateSession;
