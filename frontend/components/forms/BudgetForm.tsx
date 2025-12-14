/**
 * Budget Form Component
 * Auto-saves on every keystroke to IndexedDB
 */
'use client';

import { useBudgetStore } from '@/lib/store/useBudgetStore';

export default function BudgetForm() {
    const { budget, updateBudget } = useBudgetStore();

    const handleChange = (field: keyof typeof budget, value: string) => {
        const numValue = parseFloat(value) || 0;
        updateBudget(field, numValue);
    };

    const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all";
    const labelClass = "block text-sm font-medium text-gray-700 mb-2";

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Monthly Budget</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Income */}
                <div>
                    <label htmlFor="income" className={labelClass}>
                        💰 Income
                    </label>
                    <input
                        id="income"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.income || ''}
                        onChange={(e) => handleChange('income', e.target.value)}
                        className={inputClass}
                        placeholder="Enter monthly income"
                        aria-label="Monthly income"
                    />
                </div>

                {/* Monthly Bills */}
                <div>
                    <label htmlFor="monthly_bills" className={labelClass}>
                        🏠 Monthly Bills
                    </label>
                    <input
                        id="monthly_bills"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.monthly_bills || ''}
                        onChange={(e) => handleChange('monthly_bills', e.target.value)}
                        className={inputClass}
                        placeholder="Rent, EMI, utilities"
                        aria-label="Monthly bills including rent, EMI, and utilities"
                    />
                </div>

                {/* Food */}
                <div>
                    <label htmlFor="food" className={labelClass}>
                        🍽️ Food
                    </label>
                    <input
                        id="food"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.food || ''}
                        onChange={(e) => handleChange('food', e.target.value)}
                        className={inputClass}
                        placeholder="Groceries + dining"
                        aria-label="Food expenses including groceries and dining"
                    />
                </div>

                {/* Transport */}
                <div>
                    <label htmlFor="transport" className={labelClass}>
                        🚗 Transport
                    </label>
                    <input
                        id="transport"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.transport || ''}
                        onChange={(e) => handleChange('transport', e.target.value)}
                        className={inputClass}
                        placeholder="Fuel, cab, commute"
                        aria-label="Transport expenses including fuel, cab, and commute"
                    />
                </div>

                {/* Subscriptions */}
                <div>
                    <label htmlFor="subscriptions" className={labelClass}>
                        📱 Subscriptions
                    </label>
                    <input
                        id="subscriptions"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.subscriptions || ''}
                        onChange={(e) => handleChange('subscriptions', e.target.value)}
                        className={inputClass}
                        placeholder="OTT, SaaS, apps"
                        aria-label="Subscription expenses including OTT, SaaS, and apps"
                    />
                </div>

                {/* Miscellaneous */}
                <div>
                    <label htmlFor="miscellaneous" className={labelClass}>
                        🛍️ Miscellaneous
                    </label>
                    <input
                        id="miscellaneous"
                        type="number"
                        min="0"
                        step="0.01"
                        value={budget.miscellaneous || ''}
                        onChange={(e) => handleChange('miscellaneous', e.target.value)}
                        className={inputClass}
                        placeholder="Other expenses"
                        aria-label="Miscellaneous expenses"
                    />
                </div>
            </div>
        </div>
    );
}
