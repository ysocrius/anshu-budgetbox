/**
 * Sync Manager Hook
 * Handles background synchronization with backend API
 */
'use client';

import { useEffect, useCallback } from 'react';
import { useBudgetStore } from '../store/useBudgetStore';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export function useSyncManager() {
    const { budget, sync_status, setSyncStatus, setBudget, setOnlineStatus } = useBudgetStore();

    // Sync budget to server
    const syncToServer = useCallback(async () => {
        if (sync_status !== 'sync_pending') return;

        try {
            const response = await fetch(`${API_BASE_URL}/api/v1/budget/sync`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(budget)
            });

            if (response.ok) {
                setSyncStatus('synced');
                console.log('✅ Budget synced successfully');
            }
        } catch (error) {
            console.error('❌ Sync failed:', error);
        }
    }, [budget, sync_status, setSyncStatus]);

    // Fetch latest budget from server
    const fetchLatest = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/v1/budget/latest`);
            const data = await response.json();

            if (data.data) {
                setBudget(data.data);
                setSyncStatus('synced');
            }
        } catch (error) {
            console.error('❌ Fetch failed:', error);
        }
    }, [setBudget, setSyncStatus]);

    // Monitor online/offline status
    useEffect(() => {
        const handleOnline = () => {
            setOnlineStatus(true);
            syncToServer(); // Auto-sync when coming online
        };

        const handleOffline = () => {
            setOnlineStatus(false);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [setOnlineStatus, syncToServer]);

    return { syncToServer, fetchLatest };
}
