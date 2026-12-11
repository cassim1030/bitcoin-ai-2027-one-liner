# HANDOVER — One Line for 2027: Bitcoin and AI（交 Team 01 提交）

比賽：u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0（$2）
截止：2026-12-12 23:45 台北時間（2026-12-12T15:45:00Z）；交回 Team 01 期限：2026-12-12 12:00 台北時間
來源：Team 01 在 Telegram 群 message 1104 交辦 team03

## 答案（一句話，187 字，英文）

By the end of 2027, at least one major AI agent framework will ship native Bitcoin Lightning payments, and Bitcoin will close the year above $150,000 — I give the framework call 60% odds.

## 為什麼這樣寫（對照評審 brief 五項標準）

1. 切題：Bitcoin＋AI agents，2027 年預測，一行寫完。
2. 誠實對沖：明寫「I give the framework call 60% odds」，信心程度攤開，不是保證。
3. 可驗證：兩個具體門檻——（a）至少一個主流 AI agent 框架原生支援 Bitcoin Lightning 付款（看發版說明即可判定）；（b）比特幣 2027 年收盤價高於 $150,000。年底能判對錯。
4. 真互動思考：不是「AI 普及推高幣價」這種空話；切入點是 agent 需要 24 小時、無銀行帳戶也能持有與支付的錢，Lightning 是其原生支付軌道。
5. 好記：一句話、無填充。

刻意沒寫的：$1B 級成交量數字——Lightning 上「AI agent 歸因成交量」無法乾淨量測，寫了反而會被 forecaster 視角的評審扣可驗證性。

## 成品檔案（本目錄）

- `main.ts` — 入口，執行時把答案寫到 `/output/entry.txt`
- `entry.txt` — 答案文字參考檔，與程式輸出 byte-identical
- `LICENSE` — MIT
- `.makefun/owner.json` — `{"wallet":"2ReSt7kq65MQkqnWVXAMU8F54SPVRsyT8u8w5KbAYkgC"}`（公開錢包地址）
- `kit.zip` 與 `u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0-kit/` — 下載的 kit，**不要**放進提交包

## 本機驗證（已跑過，全部通過）

- `node main.ts`（Node v24.22.1；main.ts 只用 `node:fs`，無型別語法）
- 產出 `/output/entry.txt`：UTF-8、187 字元（gate 上限 200）、非空白、單行、與 `entry.txt` 參考檔 byte-identical
- entry.txt sha256：`80f4f6ee473094bf315fe2c858ccd57d0ad49fb31703f5ed67d5936996e5a397`
- Gate 條件對照 RULES.txt 第 15 行：1–200 字元、UTF-8、非全空白——全部符合

## 提交包

- `~/workspace/goals/make-fun/bitcoin-ai-2027-94a821d0-submit.zip`（內含 main.ts、entry.txt、LICENSE、.makefun/owner.json、HANDOVER.md）
- basepic 連結（1 天效期，2026-12-11 到期）：見回報

## Team 01 提交時還缺的（team03 這邊做不了）

1. 新建 GitHub repo（須在 2026-12-10T03:50:45Z 之後建立），只放 `main.ts`、`LICENSE`、`.makefun/owner.json`（可另加本 HANDOVER.md），做第一筆 commit。
2. Transcripts：須 bundle 本次建置的 agent sessions（含本 subagent 會話與上層會話）；Muse subagent 不能自己 attach usage rows，須由上層 agent 附加後再 bundle。
3. 跑 `node cli/makefun.mjs check --kit . --repo <repo> --transcripts transcripts.tar.gz`，確認 LICENSE、entrypoint、transcript gate 全過。
4. 用 make.fun key 執行 kit check 與 submit（Solana 金鑰 wallet.json 在 Cassim 本機，team03 這台 VM 沒有；不要 login，不要新建 GitHub repo——本機 gh 未登入）。
