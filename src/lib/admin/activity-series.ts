/** Seven calendar days in Nigeria. WAT is UTC+1 throughout the year. */
export type ActivityDay = { date: string; inquiries: number; content: number };
const DAY = 86_400_000;
const WAT = 3_600_000;
export function activityWindow(now: Date) {
  const today = Math.floor((now.getTime()+WAT)/DAY)*DAY;
  const days = Array.from({length:7},(_,i)=>new Date(today-(6-i)*DAY).toISOString().slice(0,10));
  return { days, start: new Date(today-6*DAY-WAT).toISOString(), end: now.toISOString() };
}
export function activitySeries(days: string[], inquiries: string[], content: string[]): ActivityDay[] {
  const map = new Map(days.map(date=>[date,{date,inquiries:0,content:0}]));
  for (const [values,key] of [[inquiries,"inquiries"],[content,"content"]] as const) {
    for (const value of values) {
      const time = Date.parse(value);
      if (!Number.isFinite(time)) continue;
      const date = new Date(time+WAT).toISOString().slice(0,10);
      const day = map.get(date);
      if (day) day[key]++;
    }
  }
  return Array.from(map.values());
}
