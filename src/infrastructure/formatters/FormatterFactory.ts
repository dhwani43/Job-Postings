import { injectable } from 'tsyringe';
import { IFormatter } from '@core/interfaces/IFormatter';
import { XmlFormatter } from './XmlFormatter';
import { JsonFormatter } from './JsonFormatter';
import { OutputFormat } from '@shared/constants';

/**
 * Factory to create appropriate formatter
 */
@injectable()
export class FormatterFactory {
  constructor(
    private xmlFormatter: XmlFormatter,
    private jsonFormatter: JsonFormatter,
  ) {}

  /**
   * Create formatter based on format type
   */
  create(format: OutputFormat): IFormatter {
    switch (format) {
      case OutputFormat.JSON:
        return this.jsonFormatter;
      case OutputFormat.XML:
      default:
        return this.xmlFormatter;
    }
  }

  /**
   * Determine format from query parameter or Accept header
   */
  determineFormat(formatParam?: string, acceptHeader?: string): OutputFormat {
    // Query parameter takes precedence
    if (formatParam) {
      return formatParam.toLowerCase() === 'json' ? OutputFormat.JSON : OutputFormat.XML;
    }

    // Check Accept header
    if (acceptHeader) {
      if (acceptHeader.includes('application/json')) {
        return OutputFormat.JSON;
      }
      if (acceptHeader.includes('application/xml')) {
        return OutputFormat.XML;
      }
    }

    // Default to XML
    return OutputFormat.XML;
  }
}



