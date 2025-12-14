/**
 * Dashboard Component
 * Displays analytics, charts, and anomaly warnings
 */
'use client';

import { useBudgetStore } from '@/lib/store/useBudgetStore';
import { calculateMetrics, detectAnomalies } from '@/lib/utils/anomalyDetection';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function Dashboard() {
    const { budget } = useBudgetStore();

    const metrics = calculateMetrics(budget);
    const anomalies = detectAnomalies(budget);

    // Prepare data for pie chart
    const chartData = [
        { name: 'Monthly Bills', value: budget.monthly_bills, color: '#3B82F6' },
        { name: 'Food', value: budget.food, color: '#10B981' },
        { name: 'Transport', value: budget.transport, color: '#F59E0B' },
        { name: 'Subscriptions', value: budget.subscriptions, color: '#8B5CF6' },
        { name: 'Miscellaneous', value: budget.miscellaneous, color: '#EC4899' }
    ].filter(item => item.value > 0);

    return (
        <div className="space-y-6">
            {/* Anomaly Warnings */}
            {anomalies.length > 0 && (
                <div className="space-y-3">
                    {anomalies.map((warning, idx) => (
                        <div
                            key={idx}
                            className={`p-4 rounded-lg border-l-4 ${warning.severity === 'high'
                                ? 'bg-red-50 border-red-500'
                                : 'bg-yellow-50 border-yellow-500'
                                }`}
                            role="alert"
                            aria-live="polite"
                        >
                            <div className="flex items-start">
                                <span className="text-2xl mr-3">{warning.icon}</span>
                                <p className={`text-sm font-medium ${warning.severity === 'high' ? 'text-red-800' : 'text-yellow-800'
                                    }`}>
                                    {warning.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Burn Rate */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">🔥 Burn Rate</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">
                                {metrics.burn_rate.toFixed(1)}%
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Total Expenses / Income</p>
                </div>

                {/* Savings Potential */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">💸 Savings</p>
                            <p className={`text-3xl font-bold mt-2 ${metrics.savings_potential >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}>
                                ₹{metrics.savings_potential.toFixed(0)}
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Income - Total Spend</p>
                </div>

                {/* Month-End Prediction */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600">📅 Predicted Spend</p>
                            <p className="text-3xl font-bold text-gray-900 mt-2">
                                ₹{metrics.predicted_month_end_spend.toFixed(0)}
                            </p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Projected month-end total</p>
                </div>
            </div>

            {/* Category Pie Chart */}
            {chartData.length > 0 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">🍰 Expense Breakdown</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name}: ${percent ? (percent * 100).toFixed(0) : 0}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => `₹${value.toFixed(2)}`} />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}
