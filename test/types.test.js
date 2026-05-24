"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const types_1 = require("../src/collectors/types");
describe('PacsStudyEventSchema', () => {
    it('should pass validation for a valid study-complete event', () => {
        const event = {
            study_id: 'S20260524001',
            patient_id: 'P001',
            modality: 'CT',
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: null,
            event_type: 'study-complete',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(true);
    });
    it('should pass validation for a valid report-published event', () => {
        const event = {
            study_id: 'S20260524001',
            patient_id: 'P001',
            modality: 'CT',
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: '2026-05-25T11:00:00Z',
            event_type: 'report-published',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(true);
    });
    it('should fail validation for missing study_id', () => {
        const event = {
            patient_id: 'P001',
            modality: 'CT',
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: null,
            event_type: 'study-complete',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(false);
    });
    it('should fail validation for invalid modality', () => {
        const event = {
            study_id: 'S20260524001',
            patient_id: 'P001',
            modality: 'XRAY', // invalid
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: null,
            event_type: 'study-complete',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(false);
    });
    it('should fail validation for invalid event_type', () => {
        const event = {
            study_id: 'S20260524001',
            patient_id: 'P001',
            modality: 'CT',
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: null,
            event_type: 'invalid-event',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(false);
    });
    it('should fail validation for invalid datetime format', () => {
        const event = {
            study_id: 'S20260524001',
            patient_id: 'P001',
            modality: 'CT',
            study_complete_time: '2026-05-25', // not datetime, just date
            report_publish_time: null,
            event_type: 'study-complete',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(false);
    });
    it('should fail validation for missing patient_id', () => {
        const event = {
            study_id: 'S20260524001',
            modality: 'CT',
            study_complete_time: '2026-05-25T10:30:00Z',
            report_publish_time: null,
            event_type: 'study-complete',
        };
        const result = types_1.PacsStudyEventSchema.safeParse(event);
        expect(result.success).toBe(false);
    });
});
//# sourceMappingURL=types.test.js.map