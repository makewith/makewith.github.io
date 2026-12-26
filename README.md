# makewith

[makewith.jp](https://makewith.jp) のソースです。
つくる人が集まり、つくり続ける場所として、もくもく会の案内や、つくったもの、つくっている途中の記録を載せています。

サイトは [Void](https://void.cloud) と React で作り、すべてのページをビルド時に HTML として書き出しています。
公開先は GitHub Pages です。
色と書体は、makerbee のブランドの決まりに合わせています。
色は、ブランドの `tokens.css` をそのまま写した `src/brand/tokens.css` から読み込んでいます。
ブランドの色が変わったら、このファイルを写し直します(手で書き換えません)。
ロゴには [Nunito](https://fonts.google.com/specimen/Nunito)、見出しやナビゲーション、矢印付きのリンクには [Zen Maru Gothic](https://fonts.google.com/specimen/Zen+Maru+Gothic) を使っています(どちらも SIL Open Font License 1.1、ライセンス全文は [Nunito](https://makewith.jp/fonts/nunito-OFL.txt)、[Zen Maru Gothic](https://makewith.jp/fonts/zen-maru-gothic-OFL.txt))。
[Fontsource](https://fontsource.org) のパッケージから自前で配信しています。
本文は、長く読んでも疲れないよう、端末のフォントのままです。

## 手元で動かす

Node のバージョンは `.tool-versions` に書いてあります。
[mise](https://mise.jdx.dev) か [asdf](https://asdf-vm.com) を使っている場合は、次のどちらかのコマンドで同じバージョンが入ります。

```sh
mise install   # mise の場合
asdf install   # asdf の場合
```

依存を入れて、開発サーバーを起動します。

```sh
npm ci
npm run dev
```

http://localhost:5173 で確認できます。

`void.config.ts` を変えたときや、記録を足したり frontmatter を書き換えたりしたときは、開発サーバーを再起動してください。
トップページと一覧ページに反映されないことがあります。

公開されるものと同じ形で確かめるときは、次のコマンドを使います。
`npm run check`(`vp check` による整形の確認、lint、型チェック)、テスト、ビルドの順で、CI と同じことをします。
整形の確認で引っかかったときは、`npm run check -- --fix` で直せます。
記録の Markdown(`pages/` の `.md`)は、整形の対象に入っていません。
書き出したファイルは `dist/client/` に入ります。

```sh
npm run check
npm test
npm run build
```

## 記録を書く

記録は `pages/making/` に、1 件 1 ファイルの Markdown で書きます。
ファイル名がそのまま URL になります(`pages/making/first-meetup.md` なら `/making/first-meetup/`)。

```markdown
---
title: 第 1 回もくもく会
date: 2026-11-14
layout: article
author: 表示する名前
authorUrl: https://example.com
description: 一覧とトップページに出る 1〜2 文の説明
tags:
  - もくもく会
image: /images/first-meetup.jpg
---

本文。タイトル、日付、名前、タグはレイアウトが出すので、本文には書きません。
```

書くときの決まりは次のとおりです。

- `title`、`date`(`2026-11-14` の形)、`layout: article`、`author` は必ず書きます。書き忘れるとビルドが止まります。
- `author` は、記事に表示される名前です。本名でなくても構いません。`authorUrl` は任意で、書くと名前がそのページへのリンクになります。GitHub やブログ、個人サイトなど、自分を一番よく表すページを選んでください(`http://` か `https://` で始まる URL だけ)。
- `image` は任意です。書くと、一覧ページとトップページに画像が表示され、SNS で共有したときにも OGP 画像として使われます。画像は `public/images/` に置き、`/images/first-meetup.jpg` のように `/images/` から書きます。それ以外の形だとビルドが止まります。外部の画像も、保存してここに置きます。ページから他のサイトへ通信しないようにするためです。本文に画像を入れるときも、同じく `public/images/` に置き、`/images/...` から書きます。
- `made` は任意です。その記録が、載せてある作品のできるまでの話なら、`made: /made/tokikae/` のように、その作品の URL を書きます。記録の下に作品へのリンクが出て、作品のページの「できるまでの記録」に並びます。載っていない作品を書くとビルドが止まります。
- 日本語の段落は 1 行で書きます。段落の途中で改行すると、改行した所に空白が入ります。
- 本文でドメイン名(`makewith.jp` など)をリンクにせず書くときは、`makewith\.jp` のように `.` の前に `\` を付けます。そのままだと自動でリンクになります。
- 下書きのファイル名は `*.dev.md` にします。開発サーバーでだけ表示され、公開用のビルドには含まれません。ただし、コミットするとリポジトリ上では誰でも読めるので、公開したくない下書きはコミットしないでください。

参加した人のものづくりや活動を載せるのは、本人が希望したときだけです。
PR で記録を送ってもらう場合は、本文に含まれる HTML が意図しない表示や外部コンテンツの読み込みにつながらないかを確かめてからマージします。

## つくったものを載せる

つくったものは `pages/made/` に、1 つ 1 ファイルの Markdown で書きます。
ファイル名がそのまま URL になります(`pages/made/tokikae.md` なら `/made/tokikae/`)。
足すと、一覧(`/made/`)、巣の図、トップページの「つくったもの」に出ます。

載せるのは、つくった本人が希望したときだけです。
本人から、名前、一言、つくり始めたきっかけ、説明、リンク、正方形のアイコン、状態をもらって足します。
PR で送ってもらう場合は、記録と同じことを確かめてからマージします。

```markdown
---
title: 作品の名前
date: 2026-11-11
layout: work
author: 表示する名前
authorUrl: https://example.com
state: ongoing
why: つくり始めたきっかけを、つくった人の言葉で 1〜2 文
description: 検索や SNS で共有したときに出る 1〜2 文の説明
tagline: 一言
icon: /images/name-icon.png
image: /images/name.png
accent: "#E0563A"
links:
  - label: リンクの名前
    url: https://example.com
tags:
  - アプリ
---

何をするものかを 1〜2 文で書きます。作品のページの、名前の下に出ます。
```

書くときの決まりは次のとおりです。

- `title`、`date`、`layout: work`、`author`、`why`、`state` は必ず書きます。書き忘れるとビルドが止まります。同じ `title` の作品が 2 つあっても止まります。
- `date` は、できた日か公開した日です。一覧は、この日付の新しい順に並びます。人気や出来では並べ替えません。
- `author` と `authorUrl` は、記録と同じです。名前は一覧とトップページにも出ますが、リンクになるのは作品のページだけです。
- `state` は、`ongoing`(いまも つくっている)か `settled`(ひと区切り)です。つくった本人から連絡があったときに変えます。
- `why` は一覧と作品のページに、`tagline` はトップページと作品のページの下の一覧に出ます。
- `icon` は正方形の絵で、巣の図と一覧に出ます。`image` は一覧と作品のページに出て、OGP 画像にも使われます。どちらも `public/images/` に置きます。
- `accent` は、絵の右上に重ねる六角形の模様の色です(`#` と 6 桁)。右上が空いている絵にだけ書きます。書かなければ模様は出ません。
- `links` は、名前(`label`)と `http://` か `https://` で始まる `url` の組です。作品のページに出ます。
- `tags` は、一覧には最初の 1 つだけが出ます。作品のページには全部出ます。

### 絵を描く

`image` の絵は、もらったアイコンと名前と一言から、同じ型で描きます。
並びをそろえ、右上を模様のために空けておくためです。
描くには、Chrome と、`npm ci` で入る書体が要ります。

1. アイコンを `public/images/name-icon.png` に置きます。
2. `scripts/work-cards/template.html` を `scripts/work-cards/name.html` として写し、アイコンのパス、名前、一言を書き換えます。
3. 次のコマンドで、1280×640 の絵を書き出します。

```sh
node scripts/work-card.ts scripts/work-cards/name.html public/images/name.png
```

Chrome が既定の場所にないときは、環境変数 `CHROME` に実行ファイルのパスを入れます。
描いたら、`/made/` と作品のページを開いて、模様が名前や一言にかかっていないかを目で確かめます。
名前が長くてかかるときは、型の字を小さくするか、`accent` を書かずに模様を出さないようにします。
トキカエの絵は、この型ができる前に描いたもので、元の HTML はありません。

### 外す

本人から外してほしいと言われたら、`pages/made/name.md` を消します。
絵とアイコン、`scripts/work-cards/name.html` も消します。
その作品を `made` に書いている記録があれば、その行も消します(残っているとビルドが止まります)。

## ファイルの置き場所

| 場所                                          | 中身                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages/`                                      | ページ。`index.island.tsx` がトップ、`(prose)/about.md` が About、`404.island.tsx` が見つからない URL のページ                                                                                                                                                                                                                                                                                 |
| `pages/making/`                               | 一覧ページと記録                                                                                                                                                                                                                                                                                                                                                                               |
| `pages/made/`                                 | 一覧ページと、つくったもの                                                                                                                                                                                                                                                                                                                                                                     |
| `pages/_layouts/article.island.tsx`           | 記録のページのレイアウト                                                                                                                                                                                                                                                                                                                                                                       |
| `pages/_layouts/work.island.tsx`              | つくったもののページのレイアウト                                                                                                                                                                                                                                                                                                                                                               |
| `pages/style.css`                             | サイト全体の CSS                                                                                                                                                                                                                                                                                                                                                                               |
| `src/`                                        | 部品(`components/`)、記録の集め方(`records.ts`)、記録の frontmatter の読み方と確認(`record-frontmatter.ts` とそのテスト)、つくったものの集め方(`works.ts`)、その frontmatter の読み方と確認(`work-frontmatter.ts` とそのテスト)、OGP のタグの作り方(`og.ts` とそのテスト)、サイトマップの作り方(`sitemap.ts` とそのテスト)、サイトの設定(`site.ts`)、ブランドから写した色の `brand/tokens.css` |
| `middleware/01.og.ts`                         | 各ページに OGP と canonical のタグを足す処理(中身は `src/og.ts`)                                                                                                                                                                                                                                                                                                                               |
| `scripts/sitemap.ts`                          | ビルドのあとに、書き出したページから `sitemap.xml` を作る処理(Void にはサイトマップを作る機能がないため。`noindex` のページは入れない)                                                                                                                                                                                                                                                         |
| `scripts/work-card.ts`、`scripts/work-cards/` | つくったものの絵を描く処理と、絵の元の HTML(型は `template.html`、共通の見た目は `card.css`)                                                                                                                                                                                                                                                                                                   |
| `public/`                                     | そのまま公開されるファイル(画像、favicon、`robots.txt`、フォントのライセンス、ブランドから写したシンボルの `brand/`)                                                                                                                                                                                                                                                                           |

`pages/` や `middleware/` から `src/` を読み込むときは、`../src/` ではなく `#src/components/Photo` のように `#src/` から書きます(`package.json` の `imports` で設定しています)。

## 公開

`main` に入ると、GitHub Actions がビルドして GitHub Pages に公開します。
`/making/` のような末尾スラッシュ付きの URL で開けるよう、`void.config.ts` の `routing.trailingSlash` で各ページを `x/index.html` の形に書き出します。
PR では公開せず、`npm run check`、テスト、ビルドまでを行います。

依存の更新は Renovate が PR で届けます。
