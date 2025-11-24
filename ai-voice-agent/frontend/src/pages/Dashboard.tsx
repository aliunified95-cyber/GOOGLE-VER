import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, FileText, History } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link to="/new-simulation" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                <div className="p-5">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <Phone className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">Start New Simulation</dt>
                                <dd>
                                    <div className="text-lg font-medium text-gray-900">Run Call Flow</div>
                                </dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </Link>

            <Link to="/scripts" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                <div className="p-5">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <FileText className="h-6 w-6 text-green-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">Script Library</dt>
                                <dd>
                                    <div className="text-lg font-medium text-gray-900">Manage Phrases</div>
                                </dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </Link>

            <Link to="/logs" className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
                <div className="p-5">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <History className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="ml-5 w-0 flex-1">
                            <dl>
                                <dt className="text-sm font-medium text-gray-500 truncate">Session Logs</dt>
                                <dd>
                                    <div className="text-lg font-medium text-gray-900">View History</div>
                                </dd>
                            </dl>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default Dashboard;
