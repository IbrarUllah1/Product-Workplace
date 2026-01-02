# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────┐  ┌──────────────────┐               │
│  │   Web Browser    │  │  Mobile Browser  │               │
│  │  (React + PWA)   │  │   (Responsive)   │               │
│  └────────┬─────────┘  └────────┬─────────┘               │
│           │                      │                          │
│           └──────────┬───────────┘                          │
│                      │                                      │
│              HTTPS/WSS (TLS 1.3)                           │
│                      │                                      │
└──────────────────────┼──────────────────────────────────────┘
                       │
┌──────────────────────┼──────────────────────────────────────┐
│               APPLICATION LAYER                             │
├──────────────────────┼──────────────────────────────────────┤
│                      │                                      │
│  ┌───────────────────┴────────────────┐                    │
│  │      API Gateway / Load Balancer   │                    │
│  │    - Rate Limiting                 │                    │
│  │    - DDoS Protection               │                    │
│  │    - SSL Termination               │                    │
│  └───────────┬────────────────────────┘                    │
│              │                                              │
│    ┌─────────┴─────────┬──────────────────┐               │
│    │                   │                  │               │
│  ┌─▼────────────┐  ┌──▼──────────┐  ┌───▼──────────┐    │
│  │   Frontend   │  │   Backend    │  │  AI Service  │    │
│  │  React App   │  │  Node.js API │  │  Python API  │    │
│  │   (Vite)     │  │   Express    │  │   FastAPI    │    │
│  │              │  │              │  │              │    │
│  │ - Auth UI    │  │ - JWT Auth   │  │ - OpenAI     │    │
│  │ - Workspaces │  │ - RBAC       │  │ - Analysis   │    │
│  │ - Tasks      │  │ - REST API   │  │ - Risk Score │    │
│  │ - Documents  │  │ - WebSocket  │  │ - Summarize  │    │
│  │ - Chat       │  │ - File Mgmt  │  │              │    │
│  └──────────────┘  └─────┬────────┘  └──────────────┘    │
│                           │                                │
└───────────────────────────┼────────────────────────────────┘
                            │
┌───────────────────────────┼────────────────────────────────┐
│                    DATA LAYER                               │
├───────────────────────────┼────────────────────────────────┤
│                           │                                │
│    ┌──────────────────────┴───────────┐                   │
│    │                                  │                   │
│  ┌─▼─────────────┐        ┌──────────▼───────┐           │
│  │  PostgreSQL   │        │      Redis        │           │
│  │   Database    │        │      Cache        │           │
│  │               │        │                   │           │
│  │ - Users       │        │ - Sessions        │           │
│  │ - Workspaces  │        │ - Rate Limits     │           │
│  │ - Projects    │        │ - Real-time Data  │           │
│  │ - Documents   │        │ - Job Queue       │           │
│  │ - Tasks       │        │                   │           │
│  │ - Chat        │        └───────────────────┘           │
│  │ - Audit Logs  │                                        │
│  │               │        ┌───────────────────┐           │
│  │ (Encrypted)   │        │  File Storage     │           │
│  └───────────────┘        │  S3 / Local FS    │           │
│                           │                   │           │
│                           │ - Documents       │           │
│                           │ - Attachments     │           │
│                           │ (Encrypted)       │           │
│                           └───────────────────┘           │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   SECURITY LAYERS                        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Layer 1: Network Security                              │
│  ┌────────────────────────────────────────────┐        │
│  │ • TLS 1.3 Encryption                       │        │
│  │ • WAF (Web Application Firewall)           │        │
│  │ • DDoS Protection                          │        │
│  │ • IP Whitelisting (optional)               │        │
│  └────────────────────────────────────────────┘        │
│                        ▼                                │
│  Layer 2: Application Security                          │
│  ┌────────────────────────────────────────────┐        │
│  │ • JWT Authentication (15min expiry)        │        │
│  │ • 2FA (TOTP) for privileged accounts       │        │
│  │ • Rate Limiting (100 req/min)              │        │
│  │ • Input Validation & Sanitization          │        │
│  │ • CSRF Protection                          │        │
│  └────────────────────────────────────────────┘        │
│                        ▼                                │
│  Layer 3: Data Security                                 │
│  ┌────────────────────────────────────────────┐        │
│  │ • AES-256-GCM Encryption at Rest           │        │
│  │ • Field-Level Encryption (sensitive data)  │        │
│  │ • Database Connection Encryption           │        │
│  │ • Secure Key Management                    │        │
│  └────────────────────────────────────────────┘        │
│                        ▼                                │
│  Layer 4: Access Control                                │
│  ┌────────────────────────────────────────────┐        │
│  │ • Role-Based Access Control (RBAC)         │        │
│  │ • Resource-Level Permissions               │        │
│  │ • Attribute-Based Access (future)          │        │
│  └────────────────────────────────────────────┘        │
│                        ▼                                │
│  Layer 5: Monitoring & Auditing                         │
│  ┌────────────────────────────────────────────┐        │
│  │ • Comprehensive Audit Trails               │        │
│  │ • Security Event Logging                   │        │
│  │ • Anomaly Detection                        │        │
│  │ • Real-time Alerts                         │        │
│  └────────────────────────────────────────────┘        │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Data Flow - Document Upload with Encryption

```
┌─────────────┐                                    ┌─────────────┐
│   Browser   │                                    │   Backend   │
└──────┬──────┘                                    └──────┬──────┘
       │                                                  │
       │ 1. Select File                                  │
       ├─────────────────────────────────────────────────▶
       │    POST /documents/upload                       │
       │    { file, metadata }                           │
       │                                                  │
       │                              2. Validate File   │
       │                              - Check file type  │
       │                              - Verify size      │
       │                              - Scan for malware │
       │                                                  │
       │                              3. Generate Keys   │
       │                              - Create IV        │
       │                              - Get project key  │
       │                                                  │
       │                              4. Encrypt File    │
       │                              - AES-256-GCM      │
       │                              - Calculate hash   │
       │                              - Add auth tag     │
       │                                                  │
       │                              5. Store File      │
       │                              - Save encrypted   │
       │                              - Store metadata   │
       │                                     │           │
       │                                     │           │
       │                                ┌────▼────┐      │
       │                                │   DB    │      │
       │                                │ Metadata│      │
       │                                └─────────┘      │
       │                                     │           │
       │                                ┌────▼────┐      │
       │                                │ Storage │      │
       │                                │ File    │      │
       │                                └─────────┘      │
       │                                                  │
       │                              6. Queue AI        │
       │                                 Analysis        │
       │                                     │           │
       │                                ┌────▼────┐      │
       │                                │AI Service│     │
       │                                │ Analyze │      │
       │                                └─────────┘      │
       │                                                  │
       │                              7. Log Action      │
       │                                     │           │
       │                                ┌────▼────┐      │
       │                                │  Audit  │      │
       │                                │  Trail  │      │
       │                                └─────────┘      │
       │                                                  │
       │ 8. Return Success                               │
       │◀─────────────────────────────────────────────────
       │    { id, checksum, encrypted: true }            │
       │                                                  │
```

## Real-Time Collaboration Architecture

```
┌──────────────────────────────────────────────────────────┐
│              WebSocket Real-Time System                   │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────┐   ┌─────────┐   ┌─────────┐               │
│  │ User A  │   │ User B  │   │ User C  │               │
│  │Browser  │   │Browser  │   │Browser  │               │
│  └────┬────┘   └────┬────┘   └────┬────┘               │
│       │             │             │                      │
│       │   WebSocket │ WebSocket   │                      │
│       │   Connect   │ Connect     │                      │
│       ├─────────────┼─────────────┼──────────┐          │
│       │             │             │          │          │
│  ┌────▼─────────────▼─────────────▼──────────▼────┐    │
│  │        Socket.io Server (Backend)              │    │
│  │                                                 │    │
│  │  - Authentication via JWT                      │    │
│  │  - Room Management (workspace, project)        │    │
│  │  - Event Broadcasting                          │    │
│  │  - Connection Tracking                         │    │
│  │                                                 │    │
│  │  Events:                                       │    │
│  │  • task:updated                                │    │
│  │  • document:uploaded                           │    │
│  │  • comment:added                               │    │
│  │  • user:online / offline                       │    │
│  │  • chat:message                                │    │
│  │  • notification:new                            │    │
│  └─────────────────────────────────────────────────┘    │
│              │                      │                    │
│         ┌────▼────┐            ┌───▼────┐              │
│         │  Redis  │            │   DB   │              │
│         │  Pub/Sub│            │ Persist│              │
│         └─────────┘            └────────┘              │
│                                                          │
└──────────────────────────────────────────────────────────┘

Flow Example - Task Update:
1. User A updates task status
2. Frontend sends: socket.emit('task:update', data)
3. Server validates & saves to DB
4. Server broadcasts: io.to('workspace:123').emit('task:updated', data)
5. All connected users in workspace 123 receive update
6. Their UIs update automatically
```

## Compliance & Audit Architecture

```
┌──────────────────────────────────────────────────────────┐
│            Compliance & Audit System                      │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  Every Action Triggers:                                  │
│                                                           │
│  ┌─────────────────────────────────────────────┐        │
│  │           Action Performed                  │        │
│  │  (Create, Read, Update, Delete)             │        │
│  └─────────────────┬───────────────────────────┘        │
│                    │                                     │
│          ┌─────────┴──────────┐                         │
│          │                    │                         │
│     ┌────▼────┐          ┌───▼────┐                    │
│     │ Audit   │          │Security│                    │
│     │ Trail   │          │  Log   │                    │
│     │         │          │        │                    │
│     │ What:   │          │ Who:   │                    │
│     │ When:   │          │ Where: │                    │
│     │ Who:    │          │ How:   │                    │
│     │ Before: │          │ Status:│                    │
│     │ After:  │          │        │                    │
│     └─────────┘          └────────┘                    │
│          │                    │                         │
│          └────────┬───────────┘                         │
│                   │                                     │
│            ┌──────▼────────┐                           │
│            │  Compliance   │                           │
│            │   Checker     │                           │
│            │               │                           │
│            │ Validates:    │                           │
│            │ • ACCA Rules  │                           │
│            │ • CA Standards│                           │
│            │ • Data Policy │                           │
│            │ • Retention   │                           │
│            └───────┬───────┘                           │
│                    │                                     │
│         ┌──────────┴───────────┐                       │
│         │                      │                       │
│    ┌────▼────┐           ┌────▼────┐                  │
│    │  Alert  │           │ Report  │                  │
│    │ System  │           │Generator│                  │
│    │         │           │         │                  │
│    │ If non- │           │ Auto    │                  │
│    │compliant│           │generate │                  │
│    │ detected│           │audit    │                  │
│    └─────────┘           │reports  │                  │
│                          └─────────┘                  │
│                                                         │
│  Retention Policy Enforcement:                          │
│  ┌─────────────────────────────────────────────┐      │
│  │                                             │      │
│  │  Daily Job:                                 │      │
│  │  1. Check document age                     │      │
│  │  2. Move to archive if > retention period  │      │
│  │  3. Mark for deletion if legal hold ends   │      │
│  │  4. Secure delete after grace period       │      │
│  │                                             │      │
│  └─────────────────────────────────────────────┘      │
│                                                         │
└──────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   PRODUCTION SETUP                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────────────────────────────────┐        │
│  │         Load Balancer / CDN                │        │
│  │         (Cloudflare / AWS ALB)             │        │
│  └─────────────────┬──────────────────────────┘        │
│                    │                                    │
│     ┌──────────────┴──────────────┐                    │
│     │                              │                    │
│  ┌──▼────────────┐           ┌───▼─────────────┐      │
│  │  Web Tier 1   │           │  Web Tier 2     │      │
│  │  (Container)  │           │  (Container)    │      │
│  │               │           │                 │      │
│  │ • Frontend    │           │ • Frontend      │      │
│  │ • Backend     │           │ • Backend       │      │
│  │ • AI Service  │           │ • AI Service    │      │
│  └───────┬───────┘           └────────┬────────┘      │
│          │                            │                │
│          └─────────────┬──────────────┘                │
│                        │                                │
│            ┌───────────┴───────────┐                   │
│            │                       │                   │
│     ┌──────▼──────┐         ┌─────▼────────┐          │
│     │ PostgreSQL  │         │    Redis     │          │
│     │  Primary    │         │   Cluster    │          │
│     │             │         │              │          │
│     │ ┌────────┐  │         └──────────────┘          │
│     │ │Replica │  │                                    │
│     │ │(Read)  │  │         ┌──────────────┐          │
│     │ └────────┘  │         │ File Storage │          │
│     └─────────────┘         │  (S3/Azure)  │          │
│                              │  Encrypted   │          │
│                              └──────────────┘          │
│                                                          │
│  Monitoring:                                            │
│  • Application Metrics (DataDog/New Relic)             │
│  • Security Monitoring (SIEM)                          │
│  • Log Aggregation (ELK Stack)                         │
│  • Uptime Monitoring (Pingdom)                         │
│                                                          │
│  Backups:                                               │
│  • Hourly DB snapshots                                 │
│  • Daily full backups to off-site                      │
│  • Weekly backup testing                               │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

**This architecture ensures scalability, security, and compliance while maintaining simplicity for the initial MVP.**
