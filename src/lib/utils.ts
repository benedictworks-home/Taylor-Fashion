import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with clsx and resolve conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Sophisticated Dark African Color Palette
 * Muted Bronze Gold: #C5A059
 * Midnight Navy: #050B18
 * Deep Card Navy: #0A1428
 */
export const colors = {
  gold: '#C5A059',
  midnight: '#050B18',
  cardNavy: '#0A1428',
  white: '#FFFFFF',
};
