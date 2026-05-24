import { z } from 'zod';

/**
 * PACS 检查事件类型枚举
 */
export type EventType = 'study-complete' | 'report-published';

/**
 * PACS 检查事件结构
 */
export interface PacsStudyEvent {
  study_id: string;
  patient_id: string;
  modality: Modality;
  study_complete_time: string; // ISO 8601
  report_publish_time: string | null; // ISO 8601, null if report not yet published
  event_type: EventType;
}

/**
 * 检查模态枚举
 */
export type Modality = 'CT' | 'DR' | 'MRI' | 'CR' | 'RF';

/**
 * Zod schema for runtime validation of PacsStudyEvent
 */
export const PacsStudyEventSchema = z.object({
  study_id: z.string().min(1, 'study_id is required'),
  patient_id: z.string().min(1, 'patient_id is required'),
  modality: z.enum(['CT', 'DR', 'MRI', 'CR', 'RF'], {
    errorMap: () => ({ message: 'modality must be one of: CT, DR, MRI, CR, RF' }),
  }),
  study_complete_time: z.string().datetime({ message: 'study_complete_time must be ISO 8601 datetime' }),
  report_publish_time: z.string().datetime({ message: 'report_publish_time must be ISO 8601 datetime' }).nullable(),
  event_type: z.enum(['study-complete', 'report-published'], {
    errorMap: () => ({ message: 'event_type must be one of: study-complete, report-published' }),
  }),
});

/**
 * 状态转换历史记录条目
 */
export interface HistoryEntry {
  from_status: StudyStatus | null;
  to_status: StudyStatus;
  event: PacsStudyEvent;
  timestamp: string;
}

/**
 * 检查状态枚举
 */
export type StudyStatus = 'pending' | 'completed' | 'reported';

/**
 * 用于护士站大屏的待报告患者条目
 */
export interface ScreeningPatientEntry {
  study_id: string;
  patient_id: string;
  modality: Modality;
  complete_time: string;
  entered_at: string; // ISO 8601, when patient entered pending list
}

/**
 * WebSocket 推送的状态更新消息
 */
export interface StatusUpdate {
  study_id: string;
  patient_id: string;
  status: StudyStatus;
  modality: Modality;
  complete_time?: string;
  report_time?: string | null;
  timestamp: string;
}