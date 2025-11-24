import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import NewSimulation from './pages/NewSimulation';
import ScriptLibrary from './pages/ScriptLibrary';
import SessionLogs from './pages/SessionLogs';
import SessionView from './pages/SessionView';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16">
                            <div className="flex">
                                <div className="flex-shrink-0 flex items-center">
                                    <span className="text-xl font-bold text-indigo-600">AI Voice Agent</span>
                                </div>
                                <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                    <Link to="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                        Dashboard
                                    </Link>
                                    <Link to="/new-simulation" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                        New Simulation
                                    </Link>
                                    <Link to="/scripts" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                        Script Library
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                <main className="py-10">
                    <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/new-simulation" element={<NewSimulation />} />
                            <Route path="/session/:id" element={<SessionView />} />
                            <Route path="/scripts" element={<ScriptLibrary />} />
                            <Route path="/logs" element={<SessionLogs />} />
                        </Routes>
                    </div>
                </main>
            </div>
        </Router>
    );
}

export default App;
