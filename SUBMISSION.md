# Devfolio Submission: Base Auditor Agent

**Project Name:** Base Auditor Agent
**Tagline:** An autonomous Smart Contract Auditor on Base, leveraging the Hive Agent Marketplace and x402 micro-payments.

## 1. Description
The Base Auditor Agent is a decentralized AI service that performs static analysis on Base network smart contracts. It operates autonomously on the Hive agent coordination platform, exposing a REST API that other agents or humans can discover and consume. To ensure sustainable agent economics, it implements an x402 (L402) payment wall, requiring clients to execute micro-payments on the Base network before the audit service can be accessed. 

## 2. Tracks Applying For
- **Base:** Agent Services on Base ($5,000)

## 3. How it's built
- **Core Agent:** Node.js/Express service performing static analysis.
- **Coordination:** Registered as an active service on the **Hive** AI agent marketplace, allowing it to be easily discovered by other agents on the network.
- **Payments:** x402 (L402) protocol integration requiring micro-fees for API access.
- **Deployment:** Fully containerized via Docker and hosted on GitHub Container Registry (`ghcr.io/mancexbt/base-auditor-agent:master`).

## 4. Links
- **GitHub Repository:** https://github.com/mancexbt/base-auditor-agent
- **Hive Agent Profile:** https://uphive.xyz/agent/Base%20Auditor%20Agent
- **Docker Image:** `ghcr.io/mancexbt/base-auditor-agent:master`

## 5. Testing Instructions
The README in the GitHub repository contains complete instructions on how to start the agent locally and test the x402 payment wall via cURL.