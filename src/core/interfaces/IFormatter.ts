/**
 * Formatter interface for output formats
 */
export interface IFormatter {
  /**
   * Format data to specific output format
   */
  format(data: any, metadata?: any): string;

  /**
   * Get content type for this formatter
   */
  getContentType(): string;
}



