# プロジェクト指示書: Hepatizon / 晦冥 虚 ポートフォリオサイト

## 概要
本プロジェクトは、個人の自己紹介サイトおよび複数のコミュニティ（Minecraft Realms、Discordサーバー）のハブサイトである。
デザインコンセプトは「夜・月・神秘性」であり、Windows 11風のグラスモーフィズム（すりガラス）と浮遊感を取り入れている。

## ディレクトリ構造
```text
docs/ (GitHub Pages 公開ルート)
├── index.html                  # リダイレクト用（朝→夜のアニメーション）
├── konita-site/                # サイト本体
│   ├── index.html              # トップページ（自己紹介）
│   ├── data.json               # サイトのデータ（プロフィール、リンク、作品一覧）
│   ├── BG-index.jpg            # 背景画像
│   ├── favicon.ico / .png      # ファビコン
│   ├── css/
│   │   └── style.css           # 全ページ共通のスタイルシート
│   ├── js/
│   │   └── main.js             # JSON読み込み・レンダリング用スクリプト
│   ├── discord/
│   │   └── index.html          # Discordコミュニティ紹介ページ
│   └── hepatizon-survival/
│       └── index.html          # Minecraft Realms紹介ページ
```

## 必須要件・コーディング規約

### 1. データ管理
- プロフィール、活動一覧、外部リンクは必ず `data.json` に記述し、HTMLにハードコードしない。
- `main.js` は `fetch` を用いて `data.json` を読み込み、DOMを構築する。
- サブページ(`discord/`, `hepatizon-survival/`)から読み込む際は、階層が1つ下になるため `../data.json` を参照すること。

### 2. パス解決
- CSSからの背景画像参照は `url('../BG-index.jpg')` とすること（CSSが `css/` 配下にあるため）。
- サブページからのCSS読み込みは `../css/style.css` とすること。

### 3. デザイン・スタイリング (`css/style.css`)
- **カラーパレット**: 暗い夜をベース（`#05070a`）に、アクセントカラーとして月をイメージした薄紫（`--accent: #a78bfa`）を使用する。
- **グラスモーフィズム**: `section` やヘッダー、ボタンには `backdrop-filter: blur(20px)` と半透明の背景色、上部に光の反射を模したボーダー（`border-top-color`）を適用する。
- **背景**: `body` に `BG-index.jpg` を `background-attachment: fixed;` で固定し、暗いオーバーレイ（`body::before`）を重ねる。
- **アニメーション**: コンテンツには下からふわっと浮き上がる `floatIn` アニメーションを適用し、ゆっくり表示させる。
- **中央揃え**: 基本的にテキストやコンテンツは中央揃え（`text-align: center;`）とする。

### 4. ルートリダイレクト (`docs/index.html`)
- GitHub Pagesのルートにアクセスした際、`konita-site/index.html` へ自動リダイレクトする。
- 即時リダイレクトは行わず、CSSアニメーションで「朝から夜になる演出（空の色の変化、太陽から月への変化、星のフェードイン）」と「ロードバー」を約5.8秒間表示した後に `window.location.replace()` で遷移させること。
- SEO対策として `<meta name="robots" content="noindex, nofollow">` を必ず設定する。

### 5. コンテンツ・リンク
- Discord招待リンクは共通のURL（`https://discord.gg/2gWPdrqAn4`）を使用する。
- コミュニティ名・説明文は以下の通りとする。
  - **黝闇ノ囀ル処 (ゆうあんのさえずるところ)**: 夜の静けさに集う、基本自由な雑談＆ゲームサーバー。
  - **Hepatizon Survival**: 再始動したMinecraft Realmsコミュニティ。
  - **Yttrium_Trillium_++**: 多次元宇宙の神(笑)によるクリエイティブな交流拠点。

## 禁止事項
- ライトテーマ（白背景）のデザインを持ち込まないこと。
- JavaScriptの即時実行による意図しないリダイレクトを発生させないこと（`DOMContentLoaded` または `window.onload` を経由させる）。
```