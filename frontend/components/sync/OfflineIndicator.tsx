/**
 * Offline Indicator Component
 * Shows network status and sync status
 */
'use client';

import { useBudgetStore } from '@/lib/store/useBudgetStore';
import { useSyncManager } from '@/lib/sync/useSyncManager';

export default function OfflineIndicator() {
    const { is_online, sync_status, last_synced_at } = useBudgetStore();
    const { syncToServer } = useSyncManager();

    const getStatusColor = () => {
        if (!is_online) return 'bg-gray-500';
        if (sync_status === 'synced') return 'bg-green-500';
        if (sync_status === 'sync_pending') return 'bg-yellow-500';
        return 'bg-blue-500';
    };

    const getStatusText = () => {
        if (!is_online) return 'Offline';
        if (sync_status === 'synced') return 'Synced';
        if (sync_status === 'sync_pending') return 'Sync Pending';
        return 'Local Only';
    };

    return (
        <div className="flex items-center gap-4">
            {/* Status Badge */}
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md">
                <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`} />
                <span className="text-sm font-medium text-gray-700">
                    {getStatusText()}
                </span>
            </div>

            {/* Sync Button */}
            {is_online && sync_status === 'sync_pending' && (
                <button
                    onClick={syncToServer}
                    className="px-4 py-2 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition-colors text-sm font-medium"
                    aria-label="Sync budget to server"
                >
                    🔄 Sync Now
                </button>
            )}

            {/* Last Synced */}
            {last_synced_at && (
                <span className="text-xs text-gray-500">
                    Last synced: {new Date(last_synced_at).toLocaleTimeString()}
                </span>
            )}
        </div>
    );
}
