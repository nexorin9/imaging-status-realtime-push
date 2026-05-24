# imaging-status-realtime-push

PACS Exam Status Real-time Push System — Actively notifies nursing stations and bedside cards when imaging exams are completed but reports are not yet available.

## Target Roles

- **Imaging Technician**: Triggers push after exam completion
- **Clinician**: Views exam status in real time
- **Nursing Station Screen Duty Nurse**: Auto-updated list of patients awaiting reports

## Trigger Scenario

After CT/DR imaging is completed in the radiology department, clinicians have no way of knowing the exam is done except by calling the radiology department; nurses cannot proactively check "which patients' reports are still pending."

## Minimal Data Contract

| Field | Type | Description |
|------|------|-------------|
| study_id | string | Exam order number |
| patient_id | string | Patient ID |
| modality | string | Exam type (CT/DR/MRI) |
| study_complete_time | string | Exam completion time (ISO 8601) |
| report_publish_time | string | Report publish time (ISO 8601) |
| push_status | string | Push status |

## MVP Acceptance Story

Input desensitized data `study_id=S20260524001, patient_id=P001, modality=CT` → within 5 minutes, the bedside card displays "CT exam completed, report pending"; the nursing station screen automatically lists this patient.

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **WebSocket**: ws
- **HTTP**: Express
- **Validation**: zod
- **Logging**: pino
- **Testing**: Jest + supertest

## Core Modules

1. **PACS Event Collector** (`src/collectors/pacs-listener`): Parses DICOM MPPS / HTTP webhook events
2. **Real-time Push Engine** (`src/engine/push-engine`): WebSocket server, state machine driven pending → completed → reported
3. **Nursing Station Screen Service** (`src/services/screen-manager`): Maintains list of patients awaiting reports
4. **HIS Bedside Card Adapter** (`src/integrations/bedside-card`): REST API adapter

## Quick Start

```bash
# Install dependencies
npm install

# Build
npm run build

# Start dev server
npm run dev

# Run tests
npm test
```

## Environment Variables

```bash
cp .env.example .env
# Edit .env with actual configuration
```

## Directory Structure

```
imaging-status-realtime-push/
├── src/
│   ├── collectors/      # PACS event collection
│   ├── engine/          # State machine & push engine
│   ├── services/        # Screen service
│   ├── integrations/     # HIS bedside card adapter
│   ├── server/          # REST API
│   └── server.ts        # Main entry
├── test/                # Tests & utility scripts
├── data/                # Mock data
└── logs/                # Log output
```

## API Endpoints

| Method | Path | Description |
|------|------|-------------|
| POST | /pacs/events | Inject PACS event |
| GET | /screen/pending | Get pending report list |
| GET | /screen/subscribe | SSE real-time subscription |
| GET | /status/:studyId | Query exam status |
| GET | /status/patient/:patientId | Query all exams for a patient |
| GET | /status/history/:studyId | Query status history |
| GET | /health | Health check |
| GET | /metrics | Prometheus metrics |

## License

MIT

---

## Support the Author

If you find this project helpful, feel free to buy me a coffee! ☕

![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| Chain | Address |
|-------|---------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAuqvbWW92zabJdCmN3CSwpsVM6sd` |
