# シャドバWB 第10弾環境 対面早見表

Shadowverse: Worlds Beyond 第10弾「ニーゲルヘリア神殺事件」（2026-11-26調整後）環境向けの、**対戦中にスマホ片手で確認するための対面早見表**です。純セフィウィッチを中心に、どのデッキでも使える相手プロファイルとしてまとめています。

- **公開URL**: https://hann451.github.io/svwb-sephie-guide/

## 特徴

- **単一ページの静的サイト**: `index.html` / `style.css` / `app.js` / `data.json` のみで構成（ビルド不要・フレームワーク不要・外部CDN不要）
- **低認知負荷レイアウト**: 一覧では「デッキ名・クラス・相性バッジ・根拠バッジ・キーカード画像・脅威1行」のみ表示し、タップでアコーディオン展開（危険ターン最大3行・汎用判断・セフィー時・出典リンク）
- **片手フィルタ**: クラスチップ（全て／エルフ／ロイヤル／ウィッチ／ドラゴン／ナイトメア／ビショップ／ネメシス）＋デッキ名・キーカード検索
- **上部要点エリア**: Tier 1一覧（タップで絞り込み）、純セフィウィッチの勝ち筋4行・マリガン基準、折りたたみ式デッキリスト（コスト順・枚数つき・キーカード画像つき）、NotebookLMリンク

## ローカル確認方法

`app.js` が `data.json` を `fetch` するため、簡易 HTTP サーバー経由で開いてください。

```bash
python3 -m http.server 8000
```

ブラウザで `http://localhost:8000/` を開きます。

## ファイル構成

- `index.html` — ページ構造
- `style.css` — ダーク基調スタイル（モバイルファースト・システムフォント）
- `app.js` — `data.json` の読み込み・描画・フィルタ・WBArtsカード画像マッピング（`CARD_IMAGES`）
- `data.json` — 環境・対面・自デッキデータ
- `SPEC.md` — 実装仕様

## データ出典

各対面カードの最下部にも個別リンクを掲載しています。

- [Dexel / Dexel Canvas](https://beyond-dexel.com/)（証拠連携ロイヤル、テンポエルフ、ダストデイズエルフ、ランプドラゴン、兎ビショップ、秘術ウィッチ、監獄ビショップ、クキシロビショップ、融合ネメシス、ミッドレンジナイトメア、実験体ウィッチ、スペルウィッチ、魔手ウィッチ、海賊ロイヤル）
- [GameWith](https://gamewith.jp/shadowverse-wb/)（秘術ウィッチ、人形ネメシス、スペルウィッチ、セフィーウィッチ）
- [Game8](https://game8.jp/shadowverse-beyond/784263)（コンボエルフ）
- [note（小判鮫 クキシロ解説）](https://note.com/koban_otk/n/neb268ebe6dff)
- [にゃんたん（OTKミルティオ第10弾まとめ）](https://www.nyantan-kkkmhf.com/?p=3713)
- [YouTube（雪吹氷華 セフィー解説）](https://www.youtube.com/watch?v=a7sv-0MMSuM)
- [NotebookLM まとめノート](https://notebook.google.com/notebook/64782d26-aa66-4470-ad81-ea7f4d1fa6d5)
- カード画像（外部リンク表示）: [WBArts](https://sva.hypd.asia/)

---

ファンメイドの非公式ガイドです。カード画像はリポジトリに含めず WBArts へのリンク表示としています。
