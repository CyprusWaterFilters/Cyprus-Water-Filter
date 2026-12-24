// Through January 4, inclusive, in Cyprus (EET).
export const holidayGreetingEnd = Date.parse('2027-01-05T00:00:00+02:00');

export function holidayGreetingVisible(now = Date.now()) {
  return now < holidayGreetingEnd;
}
