# けんちゃんアプリ一覧（シンプル版）

[けんちゃんアプリ一覧（ゲーム版）](https://moracchi.github.io/kenchan-apps/) からゲーム要素を取り除き、**キャプチャー画像・タイトル・簡単な説明・リンク**だけのシンプルな構成にした iPad Safari 向けランチャーページです。

- **公開URL**: https://moracchi.github.io/kenchan-apps-simple/
- **元のゲーム版**: https://moracchi.github.io/kenchan-apps/

## 特徴

- **迷わず1タップ起動**: カード全面がリンクになっており、新しいタブですぐ開きます（タブを閉じればすぐ一覧に戻れます）。
- **iPad Safari 最適化**:
  - 縦向き（2列）・横向き（3〜4列）・Split View（1〜2列）に自動対応
  - タッチ操作向けの押しやすいカテゴリ絞り込み（44px 以上のタップ領域）
  - Safe Area（ノッチ・ホームバー）対応、タップ後の hover 張り付き防止
  - 共有ボタン → **「ホーム画面に追加」** 用アイコン（`apple-touch-icon.png`）同梱
  - 外部フォント読み込み不要（iPadOS 標準のヒラギノフォントを使用）で高速表示

## ファイル構成

```text
kenchan-apps-simple/
├── index.html            # メインHTML
├── style.css             # iPad Safari 向けレスポンシブCSS
├── app.js                # カード描画・カテゴリ絞り込み
├── apps.js               # アプリ一覧データ（追加・編集はここだけ）
├── images/               # 各アプリのキャプチャー画像（16:10 / WebP）
├── favicon.svg           # ブラウザタブ用アイコン
├── apple-touch-icon.png  # iPad ホーム画面追加用アイコン（180×180）
└── .nojekyll             # GitHub Pages 用設定
```

## 新しいアプリを追加する方法

1. キャプチャー画像（横長 `16:10` 推奨）を `images/` フォルダに入れます。
2. `apps.js` の `window.KENCHAN_APPS` 配列に 1 ブロック追加します。
3. GitHub へプッシュすると自動で公開ページに反映されます。
