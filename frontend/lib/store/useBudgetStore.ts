/**
 * Zustand Store with LocalForage Persistence
 * Implements Local-First architecture for BudgetBox
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import localforage from 'localforage';

// Configure LocalForage (IndexedDB)
localforage.config({
  name: 'BudgetBox',
  storeName: 'budgets',
  description: 'Offline-first budget storage for Anshumat Foundation'
});

export interface BudgetData {
  income: number;
  monthly_bills: number;
  food: number;
  transport: number;
  subscriptions: number;
  miscellaneous: number;
}

export type SyncStatus = 'local_only' | 'sync_pending' | 'synced';

interface BudgetStore {
  // State
  budget: BudgetData;
  sync_status: SyncStatus;
  last_synced_at: string | null;
  is_online: boolean;
  
  // Actions
  updateBudget: (field: keyof BudgetData, value: number) => void;
  setBudget: (budget: BudgetData) => void;
  setSyncStatus: (status: SyncStatus) => void;
  setOnlineStatus: (is_online: boolean) => void;
  resetBudget: () => void;
}

const DEFAULT_BUDGET: BudgetData = {
  income: 0,
  monthly_bills: 0,
  food: 0,
  transport: 0,
  subscriptions: 0,
  miscellaneous: 0
};

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set) => ({
      // Initial state
      budget: DEFAULT_BUDGET,
      sync_status: 'local_only',
      last_synced_at: null,
      is_online: typeof navigator !== 'undefined' ? navigator.onLine : false,
      
      // Update single field (auto-save on keystroke)
      updateBudget: (field, value) => 
        set((state) => ({
          budget: { ...state.budget, [field]: value },
          sync_status: 'sync_pending' // Mark as pending sync
        })),
      
      // Set entire budget (used when fetching from server)
      setBudget: (budget) => 
        set({ budget }),
      
      // Update sync status
      setSyncStatus: (status) => 
        set({ 
          sync_status: status,
          last_synced_at: status === 'synced' ? new Date().toISOString() : undefined
        }),
      
      // Update online status
      setOnlineStatus: (is_online) => 
        set({ is_online }),
      
      // Reset to default
      resetBudget: () => 
        set({ 
          budget: DEFAULT_BUDGET, 
          sync_status: 'local_only',
          last_synced_at: null
        })
    }),
    {
      name: 'budget-storage',
      storage: createJSONStorage(() => localforage)
    }
  )
);
