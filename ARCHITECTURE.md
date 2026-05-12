
---

# ARCHITECTURE.md

```md
# Architecture

## System Diagram

```mermaid
flowchart TD

A[User] --> B[React Frontend]

B --> C[Express Backend API]

C --> D[Audit Engine]

C --> E[Gemini AI Summary]

C --> F[MongoDB]

C --> G[Resend Email API]