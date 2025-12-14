/**
 * BudgetBox Dashboard - Protected Route
 * Anshumat Foundation Selection Assignment
 */
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BudgetForm from '@/components/forms/BudgetForm';
import Dashboard from '@/components/dashboard/Dashboard';
import OfflineIndicator from '@/components/sync/OfflineIndicator';
import { useSyncManager } from '@/lib/sync/useSyncManager';

export default function DashboardPage() {
    const router = useRouter();
    const { fetchLatest } = useSyncManager();

    // Check authentication
    useEffect(() => {
        const isAuthenticated = localStorage.getItem('budgetbox_auth');
        if (!isAuthenticated) {
            router.push('/');
        }
    }, [router]);

    // Fetch latest budget on mount (if online)
    useEffect(() => {
        fetchLatest();
    }, [fetchLatest]);

    const handleLogout = () => {
        localStorage.removeItem('budgetbox_auth');
        localStorage.removeItem('budgetbox_user');
        router.push('/');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                💰 BudgetBox
                            </h1>
                            <p className="text-sm text-gray-600 mt-1">
                                Anshumat Foundation | Educate. Employ. Empower.
                            </p>
                        </div>
                        <div className="flex items-center gap-4">
                            <OfflineIndicator />
                            <button
                                onClick={handleLogout}
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                                aria-label="Logout"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Budget Form */}
                    <div>
                        <BudgetForm />
                    </div>

                    {/* Right Column: Dashboard */}
                    <div>
                        <Dashboard />
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <p className="text-center text-sm text-gray-600">
                        Built for <strong>Anshumat Foundation</strong> | #DigitalForAll Initiative
                    </p>
                </div>
            </footer>
        </div>
    );
}
