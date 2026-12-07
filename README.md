<p align="center">
  <img src="./assets/banner.png" alt="chain-audit-cli — Zero-Signing Read-Only Multi-Chain Reconciliation & SHA-256 Evidence CLI" width="100%" />
</p>

<p align="center">
  <a href="https://web3.hequbing.com/"><strong>官网与只读协查咨询 · web3.hequbing.com</strong></a> ·
  <a href="https://web3.hequbing.com/btc-quantum/"><strong>BTC 量子雷达在线版</strong></a> ·
  <a href="#english-documentation"><strong>English Docs</strong></a> ·
  <a href="https://x.com/Bitplus888"><strong>X @Bitplus888</strong></a>
</p>

# chain-audit-cli · 零签名只读多链对账与 SHA-256 可复核证据 CLI

> **零 npm 依赖 · 零私钥/签名能力 · 严格遵守 `unknown ≠ 0` · 面向个人体检、安全审计与派出所/经侦/司法正式委托只读协查**
>
> **作者 / 维护者**：贺去病（He Fangsheng，常驻中国广东深圳 · [web3.hequbing.com](https://web3.hequbing.com/)）  
> **配套 Apache-2.0 开源工具**：[Reclaim Wallet Rescue](https://github.com/dongsheng123132/reclaim-wallet-rescue)（全本地助记词与鬼城链自救）｜ [btc-quantum-radar](https://github.com/dongsheng123132/btc-quantum-radar)（BTC 公钥量子暴露体检）

---

## 设计初衷

无论个人盘点旧钱包，还是安全团队、律师或司法办案单位核查公开链上资金流向，最常见也最致命的错误有两个：
1. **拿带签名权限的重钱包工具去做只读查账**，无端放大私钥暴露面；
2. **把 RPC 超时/限流静默当成余额为 0**，造成漏报与假阴性误判。

`chain-audit-cli` 整个代码仓**不包含任何助记词派生、私钥解析、交易签名或广播依赖**（输入层直接拦截疑似助记词或 64 位裸私钥），只做一件事：**把公开地址或交易哈希变成带区块高度、RPC 数据源与原始响应 SHA-256 校验值的可复核对账报告**。

## 支持范围

- **11 条主流与长尾/鬼城 EVM 链**：Ethereum L1、Base、Arbitrum、Optimism、Polygon PoS、BNB Smart Chain、zkSync Era、Gnosis (xDai)、Linea、Scroll、Merlin Chain（自动对长尾/鬼城链打风险提示标签）
- **Solana**（Finalized Slot + SOL 余额）
- **Sui**（GraphQL Checkpoint + SUI 与全部币种余额）
- **Bitcoin**（Blockstream 链上 UTXO 净余额）

## 快速使用（Node 20+，无需 `npm install`）

```bash
# 运行离线单测
npm test

# 只读盘点公开地址（默认输出 Markdown 对账表，支持 --json 与 --out 落盘）
node bin/chain-audit.mjs address 0x000000000000000000000000000000000000dEaD --chains ethereum,base,zksync

# 只读解析并留证一笔 EVM 交易（含 L2/L1 手续费、ERC-20 转账明细与 SHA-256 原始响应校验）
node bin/chain-audit.mjs tx <0x_tx_hash> --chain base --json
```

---

<a id="english-documentation"></a>

## English Documentation

**chain-audit-cli** is a zero-dependency, zero-signing, read-only multi-chain balance and transaction evidence CLI designed for personal wallet audits, security reviews, and formally authorized on-chain technical investigations.

### Hard Architectural Guarantees
- **Zero Signing / Zero Key Material**: Contains no BIP-39 derivation, private-key parsing, signing, or broadcast libraries. Input validation actively rejects suspected seed phrases and raw 64-hex private keys before making any RPC call.
- **Strict `unknown ≠ 0`**: RPC timeouts, stale nodes, or HTTP 429 rate limits are explicitly marked `unknown` and never silently coerced to zero balance.
- **Reproducible SHA-256 Evidence Digests**: Every record captures the exact block/slot height, RPC source URL, and SHA-256 digest of the raw node JSON response for independent verification.
- **Multi-Chain Coverage**: 11 EVM chains (Ethereum, Base, Arbitrum, Optimism, Polygon, BSC, zkSync Era, Gnosis, Linea, Scroll, Merlin) plus Solana, Sui, and Bitcoin.

### Quick Start (Node 20+, Zero `npm install`)
```bash
git clone https://github.com/dongsheng123132/chain-audit-cli.git
cd chain-audit-cli
npm test
node bin/chain-audit.mjs address 0x000000000000000000000000000000000000dEaD --chains ethereum,base,zksync --json
```

---

## 只读协查对接、使用边界与开源协议 / Advisory & Compliance

- **开源协议 / License**：**[Apache License 2.0](./LICENSE)**（含明确的免责、责任限制、专利授权与商标保留条款）。
- **只读与校验边界**：工具生成的区块高度与原始 RPC 响应 SHA-256 哈希仅用于数据完整性与可复核校验；司法采信仍取决于规范的取证与固定流程。
- **三不合规红线**：零托管不碰资金 · 零接触私钥原件 · 零兑换零法币中介。
- **广东 / 深圳及全国正式委托只读链上技术支持**：面向个人自查、安全团队、律师及凭正式书面委托函对接的派出所/经侦/司法机构，涉案数据全程离线不上云。详情见 **[https://web3.hequbing.com/](https://web3.hequbing.com/)**（微信 `hecare888` ｜ Email `hefangsheng@gmail.com` ｜ X [@Bitplus888](https://x.com/Bitplus888) ｜ Telegram [@dsds8848](https://t.me/dsds8848)）。
