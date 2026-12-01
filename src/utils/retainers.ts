import { Project } from '../types';
import { getLocalMonthStr, toLocalMonthStr } from './currency';

const MONTH_NAMES_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const MONTH_SHORT_ES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];

export function isValidMonthStr(val?: string | null): val is string {
  return Boolean(val && /^\d{4}-\d{2}$/.test(val.trim()));
}

export function formatMonthShortAR(monthStr: string): string {
  if (!isValidMonthStr(monthStr)) return monthStr;
  const [y, m] = monthStr.split('-').map(Number);
  const short = MONTH_SHORT_ES[(m - 1) % 12] || String(m);
  return `${short} ${y}`;
}

export function formatMonthFullAR(monthStr: string): string {
  if (!isValidMonthStr(monthStr)) return monthStr;
  const [y, m] = monthStr.split('-').map(Number);
  const full = MONTH_NAMES_ES[(m - 1) % 12] || String(m);
  return `${full} ${y}`;
}

export function shiftMonthStr(monthStr: string, deltaMonths: number): string {
  if (!isValidMonthStr(monthStr)) return getLocalMonthStr();
  const [y, m] = monthStr.split('-').map(Number);
  const d = new Date(y, m - 1 + deltaMonths, 1);
  const ny = d.getFullYear();
  const nm = String(d.getMonth() + 1).padStart(2, '0');
  return `${ny}-${nm}`;
}

export function getMonthRange(startMonth: string, endMonth: string, maxMonths: number = 36): string[] {
  if (!isValidMonthStr(startMonth) || !isValidMonthStr(endMonth)) return [];
  if (startMonth > endMonth) return [];

  const result: string[] = [];
  let cursor = startMonth;
  let guard = 0;
  while (cursor <= endMonth && guard < maxMonths) {
    result.push(cursor);
    cursor = shiftMonthStr(cursor, 1);
    guard += 1;
  }
  return result;
}

/**
 * Resolves all YYYY-MM months marked as paid for a monthly retainer or hybrid subscription.
 * Combines `project.paidMonths`, legacy `project.lastMonthlyPaymentDate`, and `paymentsHistory` billingMonth entries.
 */
export function getProjectPaidMonths(project: Pick<Project, 'paidMonths' | 'lastMonthlyPaymentDate' | 'paymentsHistory' | 'totalAmount'>): string[] {
  const paidSet = new Set<string>();

  if (Array.isArray(project.paidMonths)) {
    project.paidMonths.forEach(m => {
      if (isValidMonthStr(m)) paidSet.add(m.trim());
    });
  }

  // Backward compatibility for projects created before `paidMonths` existed
  if (isValidMonthStr(project.lastMonthlyPaymentDate)) {
    paidSet.add(project.lastMonthlyPaymentDate.trim());
  }

  // Also check paymentsHistory entries tagged with a billingMonth whose cumulative amount covers the monthly fee
  if (Array.isArray(project.paymentsHistory) && project.paymentsHistory.length > 0) {
    const totalsByMonth: Record<string, number> = {};
    project.paymentsHistory.forEach(rec => {
      if (isValidMonthStr(rec.billingMonth)) {
        const key = rec.billingMonth.trim();
        totalsByMonth[key] = (totalsByMonth[key] || 0) + (Number(rec.amount) || 0);
      }
    });
    const fee = Number(project.totalAmount) || 0;
    Object.entries(totalsByMonth).forEach(([m, sum]) => {
      if (sum > 0 && (fee === 0 || sum >= fee)) {
        paidSet.add(m);
      }
    });
  }

  return Array.from(paidSet).sort();
}

/**
 * Returns the expected billing months from project start up to `currentMonthStr`.
 */
export function getProjectExpectedMonths(
  project: Pick<Project, 'startDate' | 'createdAt'>,
  currentMonthStr: string = getLocalMonthStr()
): string[] {
  const startMonth =
    toLocalMonthStr(project.startDate) ||
    toLocalMonthStr(project.createdAt) ||
    currentMonthStr;

  if (!isValidMonthStr(startMonth)) return [currentMonthStr];
  if (startMonth > currentMonthStr) return [];

  return getMonthRange(startMonth, currentMonthStr, 36);
}

/**
 * Computes unpaid/owed months and strictly overdue months for a monthly subscription.
 */
export function getRetainerDebtSummary(
  project: Pick<Project, 'startDate' | 'createdAt' | 'paidMonths' | 'lastMonthlyPaymentDate' | 'paymentsHistory' | 'totalAmount' | 'monthlyBillingDay' | 'status'>,
  currentMonthStr: string = getLocalMonthStr(),
  currentDay: number = new Date().getDate()
): {
  paidMonths: string[];
  expectedMonths: string[];
  owedMonths: string[];
  overdueMonths: string[];
  isCurrentMonthPaid: boolean;
  isCurrentMonthOverdue: boolean;
} {
  const paidMonths = getProjectPaidMonths(project);
  const paidSet = new Set(paidMonths);
  const expectedMonths = getProjectExpectedMonths(project, currentMonthStr);

  const owedMonths =
    project.status === 'pausado'
      ? []
      : expectedMonths.filter(m => !paidSet.has(m));

  const billingDay = project.monthlyBillingDay || 15;
  const overdueMonths = owedMonths.filter(m => {
    if (m < currentMonthStr) return true;
    if (m === currentMonthStr) return currentDay > billingDay;
    return false;
  });

  const isCurrentMonthPaid = paidSet.has(currentMonthStr);
  const isCurrentMonthOverdue = !isCurrentMonthPaid && currentDay > billingDay && project.status !== 'pausado';

  return {
    paidMonths,
    expectedMonths,
    owedMonths,
    overdueMonths,
    isCurrentMonthPaid,
    isCurrentMonthOverdue,
  };
}

/**
 * Returns selectable month options for UI pickers (from project start or 5 months back, up to 2 months ahead, plus any already-paid months).
 */
export function getSelectableRetainerMonths(
  startDate?: string,
  paidMonths: string[] = [],
  currentMonthStr: string = getLocalMonthStr()
): string[] {
  const defaultMin = shiftMonthStr(currentMonthStr, -5);
  const startMonth = toLocalMonthStr(startDate);
  const minMonth =
    isValidMonthStr(startMonth) && startMonth < currentMonthStr
      ? startMonth
      : defaultMin;
  const maxMonth = shiftMonthStr(currentMonthStr, 2);

  const range = getMonthRange(minMonth < defaultMin ? minMonth : defaultMin, maxMonth, 48);
  const set = new Set([...range, ...paidMonths.filter(isValidMonthStr)]);
  return Array.from(set).sort();
}
