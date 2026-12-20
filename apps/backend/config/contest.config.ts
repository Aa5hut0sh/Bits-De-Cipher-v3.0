
export const CONTEST_START_TIME = "2026-01-16T19:00:00+05:30";
export const CONTEST_DURATION_HOURS = 26;


export const getContestStartTime = (): Date => {
  return new Date(CONTEST_START_TIME);
};


export const getContestEndTime = (): Date => {
  const startTime = getContestStartTime();
  const endTime = new Date(startTime.getTime() + CONTEST_DURATION_HOURS * 60 * 60 * 1000);
  return endTime;
};


export const hasContestStarted = (): boolean => {
  const now = new Date();
  const startTime = getContestStartTime();
  return now >= startTime;
};


export const hasContestEnded = (): boolean => {
  const now = new Date();
  const endTime = getContestEndTime();
  return now >= endTime;
};


export const getRemainingTime = (): number => {
  const now = new Date();
  const endTime = getContestEndTime();
  const remaining = endTime.getTime() - now.getTime();
  return Math.max(0, remaining);
};


export const getContestStatus = (): 'not-started' | 'active' | 'ended' => {
  if (!hasContestStarted()) return 'not-started';
  if (hasContestEnded()) return 'ended';
  return 'active';
};