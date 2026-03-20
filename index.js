const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Mock L402 Middleware for Base network payments
const l402Middleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('L402 ')) {
    // In a real implementation, we'd generate a macaroon and a lightning/crypto invoice
    // Here we simulate the 402 Payment Required response for the x402 protocol
    return res.status(402)
      .header('WWW-Authenticate', 'L402 macaroon="mock_macaroon", invoice="mock_invoice_for_base_network"')
      .json({
        error: "Payment Required",
        message: "Please pay the invoice to access the auditor agent.",
        invoice: "mock_invoice_for_base_network",
        macaroon: "mock_macaroon"
      });
  }

  // Very basic validation of the mock L402 token
  const token = authHeader.split(' ')[1];
  const [macaroon, preimage] = token.split(':');

  if (macaroon === 'mock_macaroon' && preimage === 'mock_preimage') {
    next();
  } else {
    return res.status(401).json({ error: "Unauthorized", message: "Invalid L402 token or preimage." });
  }
};

// Healthcheck endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Base Auditor Agent' });
});

// The Auditor endpoint - protected by L402
app.post('/api/v1/audit', l402Middleware, (req, res) => {
  const { contractAddress } = req.body;

  if (!contractAddress) {
    return res.status(400).json({ error: "Missing contractAddress in request body." });
  }

  // Mocked static analysis report
  const report = {
    contractAddress,
    status: "completed",
    timestamp: new Date().toISOString(),
    network: "Base",
    findings: [
      {
        id: "VULN-001",
        severity: "High",
        type: "Reentrancy",
        description: "Potential reentrancy vulnerability found in withdraw() function.",
        line: 42
      },
      {
        id: "VULN-002",
        severity: "Low",
        type: "Gas Optimization",
        description: "State variable can be packed to save gas.",
        line: 15
      }
    ],
    score: 75
  };

  res.json(report);
});

app.listen(port, () => {
  console.log(`Base Auditor Agent listening at http://localhost:${port}`);
});
