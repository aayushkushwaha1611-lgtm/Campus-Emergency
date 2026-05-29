import { EmergencyReport, Status } from './types';

const STORAGE_KEY = 'campus_emergency_reports';
const AUTH_KEY = 'campus_admin_auth';

// ─────────────────────────────────────────────
//  Report CRUD
// ─────────────────────────────────────────────

export function getReports(): EmergencyReport[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveReport(report: EmergencyReport): void {
  const reports = getReports();
  reports.unshift(report);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  window.dispatchEvent(new CustomEvent('reports-updated'));
}

export function updateReportStatus(id: string, newStatus: Status): void {
  const reports = getReports();
  const idx = reports.findIndex((r) => r.id === id);
  if (idx !== -1) {
    reports[idx].status = newStatus;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    window.dispatchEvent(new CustomEvent('reports-updated'));
  }
}

export function getNextStatus(current: Status): Status {
  if (current === 'Pending') return 'In Progress';
  if (current === 'In Progress') return 'Resolved';
  return 'Resolved';
}

// ─────────────────────────────────────────────
//  Auth helpers
// ─────────────────────────────────────────────

export function isAdminLoggedIn(): boolean {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    // Session expires after 2 hours
    if (Date.now() - parsed.ts > 2 * 60 * 60 * 1000) {
      sessionStorage.removeItem(AUTH_KEY);
      return false;
    }
    return parsed.authenticated === true;
  } catch {
    return false;
  }
}

export function setAdminSession(): void {
  sessionStorage.setItem(
    AUTH_KEY,
    JSON.stringify({ authenticated: true, ts: Date.now() })
  );
}

export function clearAdminSession(): void {
  sessionStorage.removeItem(AUTH_KEY);
}
