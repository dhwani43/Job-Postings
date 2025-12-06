import { IFormatter } from '@core/interfaces/IFormatter';

/**
 * Abstract base formatter class
 */
export abstract class BaseFormatter implements IFormatter {
  abstract format(data: any, metadata?: any): string;
  abstract getContentType(): string;

  /**
   * Escape XML special characters
   */
  protected escapeXml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }
}



