import type { CaseRecordType, caseStatusTypeEnum } from '../types/caseRecord';

// Dashboard card categories and the caseStatus codes each one shows.
export type CaseCategory = 'awaitingReview' | 'followUp' | 'resolved';

export const CATEGORY_STATUSES: Record<CaseCategory, readonly caseStatusTypeEnum[]> = {
  awaitingReview: ['AR'],
  followUp: ['FU'],
  resolved: ['RA', 'RD'],
};

export function isCaseCategory(value: string | null): value is CaseCategory {
  return value === 'awaitingReview' || value === 'followUp' || value === 'resolved';
}

export function countCasesByCategory(
  records: readonly CaseRecordType[],
): Record<CaseCategory, number> {
  return {
    awaitingReview: filterCasesByCategory(records, 'awaitingReview').length,
    followUp: filterCasesByCategory(records, 'followUp').length,
    resolved: filterCasesByCategory(records, 'resolved').length,
  };
}

export function filterCasesByCategory(
  records: readonly CaseRecordType[],
  category: CaseCategory,
): CaseRecordType[] {
  const statuses = CATEGORY_STATUSES[category];
  return records.filter((record) => statuses.includes(record.caseStatus));
}
