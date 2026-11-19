// Dummy data source for the dashboard counts.
// When the real API is ready, replace the body of fetchCaseCounts with a
// request to the backend; the component code does not need to change.

export interface CaseCounts {
  awaitingReview: number;
  followUp30Day: number;
  resolvedPast40Days: number;
}

const MOCK_CASE_COUNTS: CaseCounts = {
  awaitingReview: 9,
  followUp30Day: 1,
  resolvedPast40Days: 20,
};

export async function fetchCaseCounts(): Promise<CaseCounts> {
  return MOCK_CASE_COUNTS;
}
