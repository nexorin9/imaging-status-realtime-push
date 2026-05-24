import * as path from 'path';
import { parseMockCsvSync } from '../src/collectors/csv-loader';

describe('csv-loader', () => {
  const csvPath = path.join(__dirname, '../data/mock-studies.csv');

  test('parseMockCsvSync returns correct number of events', () => {
    const events = parseMockCsvSync(csvPath);
    expect(events).toHaveLength(5);
  });

  test('parseMockCsvSync returns events with correct fields', () => {
    const events = parseMockCsvSync(csvPath);

    // First event - study-complete only
    expect(events[0].study_id).toBe('S20260524001');
    expect(events[0].patient_id).toBe('P001');
    expect(events[0].modality).toBe('CT');
    expect(events[0].event_type).toBe('study-complete');
    expect(events[0].report_publish_time).toBeNull();

    // Second event - report-published
    expect(events[1].study_id).toBe('S20260524002');
    expect(events[1].patient_id).toBe('P002');
    expect(events[1].modality).toBe('DR');
    expect(events[1].event_type).toBe('report-published');
    expect(events[1].report_publish_time).toBe('2026-05-25T10:00:00Z');
  });

  test('parseMockCsvSync validates modality correctly', () => {
    const events = parseMockCsvSync(csvPath);

    const modalities = events.map((e) => e.modality);
    expect(modalities).toContain('CT');
    expect(modalities).toContain('DR');
    expect(modalities).toContain('MRI');
  });

  test('parseMockCsvSync throws on invalid CSV path', () => {
    expect(() => parseMockCsvSync('/nonexistent/path.csv')).toThrow(
      'Mock CSV file not found'
    );
  });

  test('parseMockCsvSync throws on empty CSV', () => {
    const tempDir = path.join(__dirname, '../data');
    const emptyCsvPath = path.join(tempDir, 'empty.csv');

    // Create temporary empty CSV
    const fs = require('fs');
    fs.writeFileSync(emptyCsvPath, 'study_id,patient_id,modality,study_complete_time,report_publish_time,event_type\n');

    expect(() => parseMockCsvSync(emptyCsvPath)).toThrow('CSV file must contain header and at least one data row');

    // Clean up
    fs.unlinkSync(emptyCsvPath);
  });
});