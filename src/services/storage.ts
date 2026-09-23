import {
  BankAccountDetails,
  Budget,
  Client,
  PostIt,
  Project,
  TeamMember,
  AuditLogItem,
} from '../types';

export const STORAGE_KEYS = {
  CLIENTS: 'unke_clients_v6',
  PROJECTS: 'unke_projects_v6',
  BUDGETS: 'unke_budgets_v6',
  POSTITS: 'unke_postits_v6',
  EXPENSES: 'unke_expenses_v6',
  TEAM: 'unke_team_members_v6',
  CURRENT_USER_ID: 'unke_current_user_id_v6',
  AUDIT_LOGS: 'unke_audit_logs_v6',
  STUDIO_INFO: 'unke_studio_info_v6',
  USER_BANKS: 'unke_user_banks_v6',
  DARK_MODE: 'unke_dark_mode_v6',
  AUTH_SESSION: 'unke_auth_session_v6',
  LAST_ACTIVITY: 'unke_last_activity_v6',
  ACTIVE_PRESENCES: 'unke_active_presences_v6',
  DATA_SYNC_TIMESTAMP: 'unke_data_sync_timestamp_v6',
};

// Sole authorized user for Forward Diseño (FWD)
export const DEFAULT_TEAM: TeamMember[] = [
  {
    id: 'member_fwd',
    name: 'Forward Diseño',
    role: 'Administración & Dirección General',
    email: 'fwdisenio@gmail.com',
    avatarColor: '#e58e26',
    initials: 'FWD',
  },
];

export const DEFAULT_STUDIO_BANK: BankAccountDetails = {
  bank: 'Banco Galicia',
  accountHolder: 'FORWARD DISEÑO S.H.',
  cbu: '0070142820000012894567',
  alias: 'FORWARD.DISENO.FWD',
  cuit: '30-71829304-9',
};

export const DEFAULT_USER_BANKS: Record<string, BankAccountDetails> = {
  member_fwd: {
    bank: 'Banco Galicia',
    accountHolder: 'FORWARD DISEÑO S.H.',
    cbu: '0070142820000012894567',
    alias: 'FORWARD.DISENO.FWD',
    cuit: '30-71829304-9',
  },
};

// Zero demo data: Start clean for real production usage by Forward Diseño (FWD)
export const INITIAL_CLIENTS: Client[] = [];
export const INITIAL_PROJECTS: Project[] = [];
export const INITIAL_BUDGETS: Budget[] = [];
export const INITIAL_POSTITS: PostIt[] = [];
export const INITIAL_EXPENSES: any[] = [];
export const INITIAL_AUDIT_LOGS: AuditLogItem[] = [];

// Helper functions for loading and saving
export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) {
      return defaultValue;
    }
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error loading key ${key} from storage:`, error);
    try {
      const backupItem = localStorage.getItem(`${key}_recovery`);
      if (backupItem) {
        return JSON.parse(backupItem);
      }
    } catch {
      // ignore
    }
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
    try {
      localStorage.setItem(`${key}_recovery`, serialized);
    } catch {
      // ignore secondary storage error
    }
  } catch (error) {
    console.error(`Error saving key ${key} to storage:`, error);
  }
}
