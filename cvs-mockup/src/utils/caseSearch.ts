import type { CaseRecordType } from '../types/caseRecord';

export interface CaseTextFilters {
  patientName: string;
  orderNumber: string;
}

export const EMPTY_TEXT_FILTERS: CaseTextFilters = { patientName: '', orderNumber: '' };

// Case-insensitive "contains" match. A blank filter matches everything.
// Patient name matches the patient's name; order number matches either the
// original or the reship order number.
export function filterCasesByText(
  records: readonly CaseRecordType[],
  { patientName, orderNumber }: CaseTextFilters,
): CaseRecordType[] {
  const name = patientName.trim().toLowerCase();
  const order = orderNumber.trim().toLowerCase();

  return records.filter((record) => {
    if (name && !record.patientName.toLowerCase().includes(name)) return false;
    if (
      order &&
      !record.origOrderNum.toLowerCase().includes(order) &&
      !record.reshipOrderNum.toLowerCase().includes(order)
    ) {
      return false;
    }
    return true;
  });
}
