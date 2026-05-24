import * as fs from 'fs';
import * as path from 'path';
import type { PacsStudyEvent } from './types';
import { PacsStudyEventSchema } from './types';

/**
 * Parse mock studies CSV file and return validated PacsStudyEvent array.
 * @param csvPath - Absolute path to the mock CSV file
 */
export async function parseMockCsv(csvPath?: string): Promise<PacsStudyEvent[]> {
  const filePath = csvPath || path.join(__dirname, '../../data/mock-studies.csv');

  if (!fs.existsSync(filePath)) {
    throw new Error(`Mock CSV file not found: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.trim().split('\n');

  if (lines.length < 2) {
    throw new Error('CSV file must contain header and at least one data row');
  }

  const header = lines[0].split(',').map((h) => h.trim());
  const events: PacsStudyEvent[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());

    if (values.length !== header.length) {
      throw new Error(`Row ${i + 1} has ${values.length} columns, expected ${header.length}`);
    }

    const record: Record<string, string> = {};
    header.forEach((col, idx) => {
      record[col] = values[idx];
    });

    const studyCompleteTime = record.study_complete_time;
    const reportPublishTime = record.report_publish_time;

    // Build PacsStudyEvent object
    const event: PacsStudyEvent = {
      study_id: record.study_id,
      patient_id: record.patient_id,
      modality: record.modality as PacsStudyEvent['modality'],
      study_complete_time: studyCompleteTime || '', // Default to empty string if missing
      report_publish_time: reportPublishTime || null, // null if report not yet published
      event_type: record.event_type as PacsStudyEvent['event_type'],
    };

    // Remove undefined fields for validation
    const eventForValidation = Object.fromEntries(
      Object.entries(event).filter(([, v]) => v !== undefined)
    ) as PacsStudyEvent;

    const validated = PacsStudyEventSchema.parse(eventForValidation);
    events.push(validated);
  }

  return events;
}

/**
 * Synchronous version for testing convenience
 */
export function parseMockCsvSync(csvPath?: string): PacsStudyEvent[] {
  const filePath = csvPath || path.join(__dirname, '../../data/mock-studies.csv');

  if (!fs.existsSync(filePath)) {
    throw new Error(`Mock CSV file not found: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.trim().split('\n');

  if (lines.length < 2) {
    throw new Error('CSV file must contain header and at least one data row');
  }

  const header = lines[0].split(',').map((h) => h.trim());
  const events: PacsStudyEvent[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim());

    if (values.length !== header.length) {
      throw new Error(`Row ${i + 1} has ${values.length} columns, expected ${header.length}`);
    }

    const record: Record<string, string> = {};
    header.forEach((col, idx) => {
      record[col] = values[idx];
    });

    const studyCompleteTime = record.study_complete_time;
    const reportPublishTime = record.report_publish_time;

    const event: PacsStudyEvent = {
      study_id: record.study_id,
      patient_id: record.patient_id,
      modality: record.modality as PacsStudyEvent['modality'],
      study_complete_time: studyCompleteTime || '',
      report_publish_time: reportPublishTime || null,
      event_type: record.event_type as PacsStudyEvent['event_type'],
    };

    const eventForValidation = Object.fromEntries(
      Object.entries(event).filter(([, v]) => v !== undefined)
    ) as PacsStudyEvent;

    const validated = PacsStudyEventSchema.parse(eventForValidation);
    events.push(validated);
  }

  return events;
}