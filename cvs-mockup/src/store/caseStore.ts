import { createContext, useContext } from 'react';
import type { CaseRecordType } from '../types/caseRecord';

export interface CaseStoreValue {
  records: CaseRecordType[];
  // Applies a patch to the case with this reshipOrderNum (mock save, no API).
  updateCase: (reshipOrderNum: string, patch: Partial<CaseRecordType>) => void;
}

export const CaseStoreContext = createContext<CaseStoreValue | null>(null);

export function useCases(): CaseStoreValue {
  const value = useContext(CaseStoreContext);
  if (!value) {
    throw new Error('useCases must be used inside CaseStoreProvider');
  }
  return value;
}
