import { format, parseISO } from 'date-fns';

/**
 * @utility formatDate
 * @summary Formats date strings into readable format
 * @domain core
 * @type utility-function
 * @category formatting
 */
export const formatDate = (date: string | Date, formatString: string = 'PPP'): string => {
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatString);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
};
