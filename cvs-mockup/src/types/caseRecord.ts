// Flattened case record as returned by the cases API.
// Datetimes are ISO 8601 strings (e.g. "2026-11-01T14:30:00Z") and dates are
// "YYYY-MM-DD" strings, since JSON has no native date types.

export const RESHIP_STATUS = {
  S: 'Shipped',
  C: 'Cancelled',
  F: 'FFL (CS Reship)',
} as const;
export type reshipStatusEnum = keyof typeof RESHIP_STATUS;

export const RESHIP_TYPE = {
  RL: 'RGM Lost In Transit',
  DB: 'Damaged Bottle',
  RD: 'RGM Damaged',
  WA: 'Wrong Address',
} as const;
export type reshipTypeEnum = keyof typeof RESHIP_TYPE;

export const CASE_STATUS = {
  AR: 'Awaiting RPH Review',
  RA: 'Reship Approved',
  RD: 'Reship Denied',
  FU: '30-Day Follow-Up',
} as const;
export type caseStatusTypeEnum = keyof typeof CASE_STATUS;

export const TRACKING_INFO = {
  RGM: 'RGM',
  BLAH: 'BLAH',
} as const;
export type trackingInfoEnum = keyof typeof TRACKING_INFO;

export interface CaseRecordType {
  receivedDateTime: string;
  origOrderNum: string;
  originalOrderUnitCost: number | null;
  site: string;
  clientName: string;
  clientCode: string;
  isC2: boolean;
  reshipOrderNum: string;
  followUpDate: string | null;
  relatedReshipOrderId: string;
  assignee: string;
  patientName: string;
  rxNumber: string;
  drugName: string;
  drugNDC: number;
  drugLabel: string;
  drugDispensedQty: number;
  drugDamagedQty: number;
  reshipStatus: reshipStatusEnum;
  reshipType: reshipTypeEnum;
  reshipDateTime: string;
  lastUpdateDate: string;
  caseStatus: caseStatusTypeEnum;

  // RCS Operations Update tab
  trackingInfo: trackingInfoEnum;
  carrierDeemedLossDate: string | null; // "YYYY-MM-DD", only for LIT (reshipType RL) cases
  rootCauseCmkError: string | null;
  cmbeCode: string | null;
  policeReport: boolean;
  packetInfo: string | null;
  shortNote: string | null;
  longNote: string | null;

  // Pharmacist Update tab
  deaNumber: string;
  deaForm: boolean;
  draftStatus: boolean; // true = "Required", false = "Not Required"
  rphTrackingNumber: string | null;
}
