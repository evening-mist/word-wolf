# ワードウルフ

スマホ1台を回して、司会なしで遊べるワードウルフです。

- お題の配布、話し合いタイマー、秘密投票、人狼の逆転チャンス、スコア集計までアプリが進行します。
- `index.html` だけで動きます。ビルドは不要です。
- 一度開けば、そのあとはオフラインでも遊べます(`sw.js` が一式を端末に保存します)。
- スマホのブラウザで開き「ホーム画面に追加」すると、専用アイコンと全画面表示で遊べます。

## 公開方法(GitHub Pages)

リポジトリの Settings → Pages で、Source を「Deploy from a branch」、Branch を `main` の `/ (root)` にします。

## 更新するとき

- お題や文言を変えたら、同梱フォントを作り直します(画面で使う文字だけに絞ってあるため)。
  `python3 tools/subset-fonts.py <元のTTFを置いたフォルダ>`
- `sw.js` の `VERSION` を変えると、端末に保存された古いファイルが入れ替わります。

## フォント

Dela Gothic One と Zen Kaku Gothic New を、SIL Open Font License 1.1 のもとで同梱しています(`fonts/OFL-*.txt`)。
