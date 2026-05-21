import { format } from 'date-fns';

export function extractHoursAndMinutesFromDateISOString(dateISOString: string) {
  const date = new Date(dateISOString);

  const hours = format(date, 'HH');
  const minutes = format(date, 'mm');

  return { hours, minutes };
}

export function extractDayMonthYearFromDateISOString(dateISOString: string) {
  const date = new Date(dateISOString);

  const day = format(date, 'dd');
  const month = format(date, 'MM');
  const year = format(date, 'yyyy');

  return { day, month, year };
}
