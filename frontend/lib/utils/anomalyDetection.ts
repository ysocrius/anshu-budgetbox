/**
 * Rule-based Anomaly Detection
 * 
 * IMPORTANT: No AI/LLM APIs used - Pure logic-based implementation
 * As per Anshumat Foundation requirements: "Work independently without AI-generated solutions"
 * 
 * All thresholds are hardcoded business rules:
 * - Food > 40% of income → Warning
 * - Subscriptions > 30% of income → Warning  
 * - Negative savings → Critical alert
 */
import { BudgetData } from '@/lib/store/useBudgetStore';

export interface AnomalyWarning {
    type: 'food' | 'subscriptions' | 'savings';
    severity: 'high' | 'medium';
    message: string;
    icon: string;
}

export function detectAnomalies(budget: BudgetData): AnomalyWarning[] {
    const warnings: AnomalyWarning[] = [];

    const total_expenses =
        budget.monthly_bills +
        budget.food +
        budget.transport +
        budget.subscriptions +
        budget.miscellaneous;

    const savings = budget.income - total_expenses;

    // Rule 1: Food > 40% of income
    if (budget.income > 0 && (budget.food / budget.income) > 0.4) {
        warnings.push({
            type: 'food',
            severity: 'high',
            message: 'Food expenses are over 40% of your income. Consider reducing food spend next month.',
            icon: '🍽️'
        });
    }

    // Rule 2: Subscriptions > 30% of income
    if (budget.income > 0 && (budget.subscriptions / budget.income) > 0.3) {
        warnings.push({
            type: 'subscriptions',
            severity: 'medium',
            message: 'Subscriptions are over 30% of your income. Consider cancelling unused apps.',
            icon: '📱'
        });
    }

    // Rule 3: Negative savings
    if (savings < 0) {
        warnings.push({
            type: 'savings',
            severity: 'high',
            message: 'Your expenses exceed your income. Review your budget immediately.',
            icon: '⚠️'
        });
    }

    return warnings;
}

export function calculateMetrics(budget: BudgetData) {
    const total_expenses =
        budget.monthly_bills +
        budget.food +
        budget.transport +
        budget.subscriptions +
        budget.miscellaneous;

    const burn_rate = budget.income > 0 ? (total_expenses / budget.income) * 100 : 0;
    const savings_potential = budget.income - total_expenses;

    // Simple month-end prediction (linear extrapolation)
    const days_in_month = 30;
    const current_day = new Date().getDate();
    const predicted_month_end_spend = (total_expenses / current_day) * days_in_month;

    return {
        total_expenses,
        burn_rate,
        savings_potential,
        predicted_month_end_spend
    };
}
