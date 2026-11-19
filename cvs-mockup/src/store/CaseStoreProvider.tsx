import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { CASE_RECORDS } from '../data/caseRecords';
import type { CaseRecordType } from '../types/caseRecord';
import { CaseStoreContext, type CaseStoreValue } from './caseStore';

const MAX_RECENT_CASES = 10;

export default function CaseStoreProvider({ children }: { children: ReactNode }) {
  const [records, setRecords] = useState<CaseRecordType[]>(CASE_RECORDS);
  const [recentReshipOrderNums, setRecent] = useState<string[]>([]);
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const updateCase = useCallback((reshipOrderNum: string, patch: Partial<CaseRecordType>) => {
    setRecords((prev) =>
      prev.map((record) =>
        record.reshipOrderNum === reshipOrderNum ? { ...record, ...patch } : record,
      ),
    );
  }, []);

  const markSeen = useCallback((reshipOrderNum: string) => {
    setRecent((prev) => [reshipOrderNum, ...prev.filter((num) => num !== reshipOrderNum)].slice(0, MAX_RECENT_CASES));
  }, []);

  const removeSeen = useCallback((reshipOrderNum: string) => {
    setRecent((prev) => prev.filter((num) => num !== reshipOrderNum));
  }, []);

  const value = useMemo<CaseStoreValue>(
    () => ({
      records,
      updateCase,
      recentReshipOrderNums,
      markSeen,
      removeSeen,
      unsavedChanges,
      setUnsavedChanges,
    }),
    [records, updateCase, recentReshipOrderNums, markSeen, removeSeen, unsavedChanges],
  );

  return <CaseStoreContext.Provider value={value}>{children}</CaseStoreContext.Provider>;
}
