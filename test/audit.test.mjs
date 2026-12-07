import test from "node:test";
import assert from "node:assert/strict";

import {
  EVM_CHAINS,
  ERC20_TRANSFER_TOPIC,
  decodeEvmTxEvidence,
  detectAddressKind,
  formatUnitsBigInt,
  renderAddressAuditMarkdown,
  sha256Hex,
} from "../src/audit.mjs";

test("detectAddressKind identifies public addresses and hard-rejects mnemonics or raw private keys", () => {
  assert.equal(detectAddressKind("0x000000000000000000000000000000000000dEaD"), "evm");
  assert.equal(detectAddressKind("0x0000000000000000000000000000000000000000000000000000000000000002"), "sui");
  assert.equal(detectAddressKind("bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4"), "btc");
  assert.equal(detectAddressKind("11111111111111111111111111111111"), "solana");

  // 严禁接受助记词或裸私钥
  assert.throws(() => detectAddressKind("abandon abandon abandon about"), /严禁输入助记词/);
  assert.throws(() => detectAddressKind("a".repeat(64)), /绝不接受私钥/);
});

test("decodeEvmTxEvidence parses block, gas + L1 fee, and known ERC-20 transfer logs with SHA-256", () => {
  const base = EVM_CHAINS.find((c) => c.id === "base");
  const receipt = {
    transactionHash: "0x" + "1".repeat(64),
    status: "0x1",
    blockNumber: "0x100",
    from: "0x1111111111111111111111111111111111111111",
    to: "0x2222222222222222222222222222222222222222",
    gasUsed: "0x5208", // 21000
    effectiveGasPrice: "0x3b9aca00", // 1 gwei
    l1Fee: "0x1000",
    logs: [
      {
        address: "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913", // Base USDC
        topics: [
          ERC20_TRANSFER_TOPIC,
          "0x0000000000000000000000001111111111111111111111111111111111111111",
          "0x0000000000000000000000002222222222222222222222222222222222222222",
        ],
        data: "0x0000000000000000000000000000000000000000000000000000000005f5e100", // 100 USDC
      },
    ],
  };
  const hash = sha256Hex(JSON.stringify(receipt));
  const ev = decodeEvmTxEvidence({ value: "0x0" }, receipt, base, hash);
  assert.equal(ev.status, "success");
  assert.equal(ev.blockNumber, 256);
  assert.equal(ev.l1DataFeeIncluded, true);
  assert.equal(ev.erc20Transfers.length, 1);
  assert.equal(ev.erc20Transfers[0].symbol, "USDC");
  assert.equal(ev.erc20Transfers[0].amountFormatted, "100");
  assert.equal(ev.rawSha256, hash);
});

test("renderAddressAuditMarkdown preserves unknown != 0 and flags ghost chains", () => {
  const md = renderAddressAuditMarkdown({
    address: "0x000000000000000000000000000000000000dEaD",
    kind: "evm",
    generatedAt: "2026-12-07T00:00:00.000Z",
    summary: { totalChains: 2, okChains: 1, unknownChains: 1 },
    chains: [
      { chain: "Base", risk: "core", status: "ok", blockNumber: 1000, nativeSymbol: "ETH", nativeBalance: "0.5", tokens: [], rawSha256: "abcdef0123456789" },
      { chain: "zkSync Era", risk: "ghost_warning", status: "unknown", blockNumber: null, nativeSymbol: "ETH", nativeBalance: null, tokens: [{ symbol: "USDC.e", status: "unknown", balance: null }], rawSha256: null },
    ],
  });
  assert.ok(md.includes("unknown ≠ 0"));
  assert.ok(md.includes("❓ 未知"));
  assert.ok(md.includes("鬼城/长尾流动性风险"));
  assert.equal(formatUnitsBigInt("1500000", 6), "1.5");
});
