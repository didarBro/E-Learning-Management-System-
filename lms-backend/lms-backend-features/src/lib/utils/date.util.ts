/**
 * Date and time utility functions
 */

/**
 * Calculates expiry date from a duration string
 * @param duration - Duration string (e.g., '15m', '7d', '1h')
 * @returns Expiry date
 */
export function calculateExpiryDate(duration: string): Date {
  const expiresInMs = parseDuration(duration);
  return new Date(Date.now() + expiresInMs);
}

/**
 * Parses a duration string to milliseconds
 * Supports formats: '15m', '7d', '1h', '30s', or plain numbers (treated as seconds)
 * @param duration - Duration string
 * @returns Duration in milliseconds
 * @throws Error if duration format is invalid
 */
export function parseDuration(duration: string): number {
  const trimmed = duration.trim();
  const numeric = Number(trimmed);

  // If it's a plain number, treat as seconds
  if (!Number.isNaN(numeric)) {
    return numeric * 1000;
  }

  // Parse format like "15m", "7d", "1h", "30s"
  const regex = /^(\d+)([smhd])$/i;
  const match = trimmed.match(regex);

  if (!match) {
    throw new Error(`Invalid duration format: ${duration}`);
  }

  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();

  const unitMap: Record<string, number> = {
    s: 1000, // seconds
    m: 60 * 1000, // minutes
    h: 60 * 60 * 1000, // hours
    d: 24 * 60 * 60 * 1000, // days
  };

  return value * unitMap[unit];
}

/**
 * Formats a date to ISO string
 * @param date - Date object or date string
 * @returns ISO formatted date string
 */
export function formatDateToISO(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toISOString();
}

/**
 * Gets current timestamp in ISO format
 * @returns Current timestamp as ISO string
 */
export function getCurrentTimestamp(): string {
  return new Date().toISOString();
}
