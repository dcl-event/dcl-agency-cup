# CROSS supported by DCL

- 企画の大枠：`PLAN.md`
- ライバー向けページ：`index.html` ／ リスナー向け山割り：`bracket.html`（`?demo=1` でダミー表示）
- 表示の更新は `assets/cup-data.js` だけ
- 1回戦の組み合わせ：`tools/draw.html` に名簿（表示名, 事務所, 先月のダイヤ）を貼る → 出てきた部分を `cup-data.js` に貼る
- データの確認：`tools/check.html`
- 作りは `dcl-event/dcl-tiktok-event-calendar` の PRIDE 12月版（pride5）を流用。色はDCLロゴの紫・赤・オレンジ
- 顔写真：`assets/avatars/<TikTokのID>.webp`（無い人は頭文字の丸）
- `tools/story.html` … ストーリー用の画像（1080×1920）を cup-data.js から作る。告知・対戦カード・勝ち上がり・優勝。`?demo=1` で仮の名前。
