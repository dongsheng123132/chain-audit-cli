# chain-audit-cli · 零签名只读多链对账与可复核证据 CLI

> **零 npm 依赖 · 零私钥/签名能力 · 严格遵守 `unknown ≠ 0` · 面向个人体检、安全审计与正式委托只读协查**
>
> 官网与技术咨询：[https://web3.hequbing.com](https://web3.hequbing.com) ｜ 配套本地自救工具：[reclaim-wallet-rescue](../reclaim-wallet-rescue)

## 设计初衷

无论个人盘点旧钱包，还是安全团队/司法技术顾问核查链上流向，最常见也最致命的错误有两个：
1. **拿带签名权限的重钱包工具去做只读查账**，无端放大私钥暴露面；
2. **把 RPC 超时/限流当成余额为 0**，造成漏报与假阴性误判。

`chain-audit-cli` 整个代码仓**不包含任何助记词派生、私钥解析、交易签名或广播依赖**（甚至会在输入层直接拦截疑似助记词或 64 位裸私钥），只做一件事：**把公开地址或交易哈希变成带区块高度、RPC 数据源与原始响应 SHA-256 校验值的可复核对账报告**。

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

## 使用边界、开源协议与商标声明

- **开源协议**：本项目采用 **[Apache License 2.0](./LICENSE)** 发布（含明确的免责、责任限制、专利授权与商标保留条款）。
- **只读与校验边界**：工具生成的区块高度与原始 RPC 响应 SHA-256 哈希仅用于**数据完整性与可复核校验**；司法或合规场景下的证据采信仍取决于规范的取证与固定流程。
- **非投资与非法律意见**：本工具输出仅反映采样时刻公开区块链节点返回的客观状态，不构成投资、审计鉴证或法律意见；项目不提供托管、兑换、撮合或交易执行功能。
- **商标与背书限制**：依据 Apache-2.0 第 6 条，未经作者书面许可，任何第三方不得使用本项目名称、域名或作者标识暗示官方合作或背书。
- 如需正式只读技术咨询或架构支持，请访问 [https://web3.hequbing.com](https://web3.hequbing.com) 或联系 `hefangsheng@gmail.com`。
