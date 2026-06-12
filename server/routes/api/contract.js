const express = require('express');
const path = require('path');
const { createPublicClient, http } = require('viem');
const { sepolia } = require('viem/chains');

const router = express.Router();

const RPC_URL = process.env.SEPOLIA_RPC_URL;
const CONTRACT_JSON = path.join(__dirname, '../../../src/contracts/PropertyRegistry.json');

function loadContract() {
  delete require.cache[require.resolve(CONTRACT_JSON)];
  return require(CONTRACT_JSON);
}

function getClient() {
  if (!RPC_URL) throw new Error('SEPOLIA_RPC_URL is not configured');

  return createPublicClient({ chain: sepolia, transport: http(RPC_URL) });
}

// @route   GET /api/contract/properties
// @desc    Read property IDs from the on-chain PropertyRegistry contract
// @access  Public
router.get('/properties', async (req, res) => {
  if (!RPC_URL) return res.status(503).json({ error: 'SEPOLIA_RPC_URL is not configured' });

  try {
    const { address, abi } = loadContract();
    const client = getClient();

    const properties = await client.readContract({
      address,
      abi,
      functionName: 'getProperties',
    });

    res.json(properties);
  } catch (err) {
    console.error('Error reading contract:', err.message);
    res.status(500).json({
      error: 'Failed to read properties from contract',
      details: err.message,
    });
  }
});

module.exports = router;
