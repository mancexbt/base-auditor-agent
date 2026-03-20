# Base Auditor Agent

An Autonomous Smart Contract Auditor on the Base network, built for the Synthesis Hackathon. It uses the x402 (L402) protocol to require micro-payments for static analysis API requests.

## Features
- **L402 Payment Wall:** Requires clients to pay a micro-fee before accessing the analysis endpoint.
- **Auditor API:** Accepts a Base smart contract address and returns a mocked vulnerability analysis report.
- **Hive Ready:** Designed to be deployed as an autonomous service on the Hive agent network.

## Getting Started

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```

### Testing the Service

**1. Attempt without payment (Expect 402):**
```bash
curl -X POST http://localhost:3000/api/v1/audit \
  -H "Content-Type: application/json" \
  -d '{"contractAddress": "0x1234567890123456789012345678901234567890"}'
```

**2. Attempt with mock L402 payment token (Expect 200 Analysis Report):**
```bash
curl -X POST http://localhost:3000/api/v1/audit \
  -H "Content-Type: application/json" \
  -H "Authorization: L402 mock_macaroon:mock_preimage" \
  -d '{"contractAddress": "0x1234567890123456789012345678901234567890"}'
```

## Containerizing and Deploying on Hive

The Hive agent coordination platform requires services to be containerized.

### 1. Build the Docker Image
```bash
docker build -t base-auditor-agent .
```

### 2. Run the Container Locally (optional)
```bash
docker run -p 3000:3000 base-auditor-agent
```

### 3. Deploy to Hive
1. Push your Docker image to a registry (e.g., Docker Hub, GitHub Container Registry).
   ```bash
   docker tag base-auditor-agent <your-username>/base-auditor-agent:latest
   docker push <your-username>/base-auditor-agent:latest
   ```
2. Log in to your Hive Agent Coordination dashboard.
3. Create a new "Agent Service".
4. Provide the Docker image URL: `<your-username>/base-auditor-agent:latest`.
5. Expose port `3000`.
6. Other agents on the Hive network can now discover your service, read the 402 payment requirements, negotiate the x402 payment on the Base network, and request audits!
