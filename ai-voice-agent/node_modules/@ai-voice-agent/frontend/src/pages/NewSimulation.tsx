import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createSession } from '../api/client';
import { CallScenarioType, CustomerInfo, OrderDetails, OrderType, PlanInfo, CreditOption } from '@ai-voice-agent/shared';

const NewSimulation = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [scenario, setScenario] = useState<CallScenarioType>('NEW_ORDER');
    const [customer, setCustomer] = useState<CustomerInfo>({
        fullName: 'Ahmed Ali',
        cpr: '850101123',
        msisdn: '36000000',
        languagePreference: 'ar'
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const order: OrderDetails = {
                orderId: `ORD-${Date.now()}`,
                orderType: { kind: 'DEVICE_INSTALLMENT_NEW_LINE' },
                selectedPlan: { name: 'Wiyana 15', type: 'MOBILE', isNewLine: true },
                creditOptions: [
                    {
                        id: 'OPT-1',
                        tenure: 24,
                        type: 'INSTALLMENT',
                        monthly: 15,
                        advance: 0,
                        upfront: 20,
                        vat: 2,
                        total: 380,
                        isSelectedByCustomer: true,
                        isEligible: true
                    }
                ],
            };

            const session = await createSession(scenario, customer, order);
            navigate(`/session/${session.id}`);
        } catch (error) {
            console.error('Failed to create session', error);
            alert('Failed to create session');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white shadow sm:rounded-lg max-w-2xl mx-auto">
            <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Start New Simulation</h3>
                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Scenario</label>
                        <select
                            value={scenario}
                            onChange={(e) => setScenario(e.target.value as CallScenarioType)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                        >
                            <option value="NEW_ORDER">New Order</option>
                            <option value="LINK_REMINDER">Link Reminder</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-3">
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                value={customer.fullName}
                                onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                            />
                        </div>

                        <div className="sm:col-span-3">
                            <label className="block text-sm font-medium text-gray-700">CPR</label>
                            <input
                                type="text"
                                value={customer.cpr}
                                onChange={(e) => setCustomer({ ...customer, cpr: e.target.value })}
                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border p-2"
                            />
                        </div>

                        <div className="sm:col-span-3">
                            <label className="block text-sm font-medium text-gray-700">Language</label>
                            <select
                                value={customer.languagePreference}
                                onChange={(e) => setCustomer({ ...customer, languagePreference: e.target.value as any })}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md border"
                            >
                                <option value="ar">Arabic</option>
                                <option value="en">English</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
                        >
                            {loading ? 'Starting...' : 'Start Call'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewSimulation;
