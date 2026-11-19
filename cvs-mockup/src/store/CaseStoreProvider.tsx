import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { CASE_RECORDS } from '../data/caseRecords';
import type { CaseRecordType } from '../types/caseRecord';
import { CaseStoreContext, type CaseStoreValue } from './caseStore';

export default function CaseStoreProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<CaseRecordType[]>(CASE_RECORDS);

  const updateCase = useCallback((reshipOrderNum: string, patch: Partial<CaseRecordType>) => {
    setRecords((prev) =>
      prev.map((record) =>
        record.reshipOrderNum === reshipOrderNum ? { ...record, ...patch } : record,
      ),
    );
  }, []);

  const value = useMemo<CaseStoreValue>(() => ({ records, updateCase }), [records, updateCase]);

  return <CaseStoreContext.Provider value={value}>{children}</CaseStoreContext.Provider>;
}
