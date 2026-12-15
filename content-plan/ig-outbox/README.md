# IG 發文排程區（ig-outbox）

IG自動回應 GAS（IG_AutoPublish.gs）每 15 分鐘檢查這裡，時間到就發 IG 輪播貼文。

每篇一個資料夾：`content-plan/ig-outbox/<POST 編號>/`
- `01.jpg`、`02.jpg`…：輪播圖（JPEG，1080×1350，最多 10 張；1 張就發單圖貼文）
- `caption.txt`：IG 文案全文（含 hashtag，2,200 字以內）
- `meta.json`：
  - `publish_at`：發文時間（ISO 格式，台灣時間 +08:00）
  - `status`：`pending` 待發 → GAS 發出後改成 `published`，並寫入 `media_id`、`permalink`
  - 發失敗會改成 `error` 並寫 `error` 訊息，修正後改回 `pending` 會重試

要撤下或延後：把 `status` 改成 `hold`，或修改 `publish_at`。
發文後 Auto_BlogSync 會照常抓新貼文、綁定 Rules、推到 ig-inbox 轉部落格。
這個資料夾的變動不會觸發網站部署。
