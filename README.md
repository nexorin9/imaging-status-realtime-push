# imaging-status-realtime-push

PACS 检查状态实时推送系统 - 影像检查完成但报告未出时主动通知护士站与床头卡。

## 目标岗位

- **影像科技师**：检查完成后触发推送
- **临床医生**：实时查看检查状态
- **护士站大屏值班护士**：待出报告患者列表自动更新

## 触发场景

影像科 CT/DR 检查完成后，临床医生不知道检查已完成，只能电话问影像科；护士无法主动巡查「哪些患者报告未出」。

## 最小数据契约

| 字段 | 类型 | 说明 |
|------|------|------|
| study_id | string | 检查单号 |
| patient_id | string | 患者ID |
| modality | string | 检查类型（CT/DR/MRI） |
| study_complete_time | string | 检查完成时间（ISO 8601） |
| report_publish_time | string | 报告发布时间（ISO 8601） |
| push_status | string | 推送状态 |

## MVP 验收故事

输入脱敏数据 `study_id=S20260524001, patient_id=P001, modality=CT` → 5分钟内床头卡显示「CT检查完成，待报告」；护士站大屏自动列出该患者。

## 技术栈

- **运行时**：Node.js 18+
- **语言**：TypeScript
- **WebSocket**：ws
- **HTTP**：Express
- **验证**：zod
- **日志**：pino
- **测试**：Jest + supertest

## 核心模块

1. **PACS 事件采集模块**（`src/collectors/pacs-listener`）：解析 DICOM MPPS / HTTP webhook 事件
2. **实时推送引擎**（`src/engine/push-engine`）：WebSocket 服务器，状态机驱动 pending → completed → reported
3. **护士站大屏服务**（`src/services/screen-manager`）：维护待报告患者列表
4. **HIS 床头卡适配器**（`src/integrations/bedside-card`）：REST API 适配器

## 快速开始

```bash
# 安装依赖
npm install

# 构建
npm run build

# 启动开发服务器
npm run dev

# 运行测试
npm test
```

## 环境变量

```bash
cp .env.example .env
# 编辑 .env 填入实际配置
```

## 目录结构

```
imaging-status-realtime-push/
├── src/
│   ├── collectors/      # PACS 事件采集
│   ├── engine/          # 状态机与推送引擎
│   ├── services/        # 大屏服务
│   ├── integrations/     # HIS 床头卡适配器
│   ├── server/          # REST API
│   └── server.ts        # 主入口
├── test/                # 测试与工具脚本
├── data/                # Mock 数据
└── logs/                # 日志输出
```

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | /pacs/events | 注入 PACS 事件 |
| GET | /screen/pending | 获取待报告列表 |
| GET | /screen/subscribe | SSE 实时订阅 |
| GET | /status/:studyId | 查询检查状态 |
| GET | /status/patient/:patientId | 查询患者所有检查 |
| GET | /status/history/:studyId | 查询状态历史 |
| GET | /health | 健康检查 |
| GET | /metrics | Prometheus 指标 |

## License

MIT

---

## 支持作者

如果您觉得这个项目对您有帮助，欢迎打赏支持！
Wechat:gdgdmp
![Buy Me a Coffee](buymeacoffee.png)

**Buy me a coffee (crypto)**

| 币种 | 地址 |
|------|------|
| BTC | `bc1qc0f5tv577z7yt59tw8sqaq3tey98xehy32frzd` |
| ETH / USDT | `0x3b7b6c47491e4778157f0756102f134d05070704` |
| SOL | `6Xuk373zc6x6XWcAAcqvbWW92zabJdCmN3CSwpsVM6sd` |