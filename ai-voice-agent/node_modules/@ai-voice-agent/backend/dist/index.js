"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const http_1 = __importDefault(require("http"));
const path_1 = __importDefault(require("path"));
const config_1 = require("./config/config");
const sessionRoutes_1 = __importDefault(require("./routes/sessionRoutes"));
const scriptRoutes_1 = __importDefault(require("./routes/scriptRoutes"));
(0, config_1.validateConfig)();
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/sessions', sessionRoutes_1.default);
app.use('/api/scripts', scriptRoutes_1.default);
app.use('/recordings', express_1.default.static(path_1.default.resolve(__dirname, '../../../recordings')));
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});
server.listen(config_1.config.port, () => {
    console.log(`Server running on ${config_1.config.appBaseUrl}`);
});
