---
name: green-keeping
description:
  依存関係(npm パッケージ・GitHub Actions・Node)を棚卸しして最新化し、カテゴリごとに品質ゲートを通しながらコミットして、develop への PR 作成まで進めるためのスキル。
  更新を適用する前に、棚卸しの結果と更新方針をまとめて提示し、ユーザーの承認を得る。
  `/green-keeping` で明示的に起動するほか、依存関係の一括更新を依頼されたときにも使う。
---

# green-keeping

本リポジトリの依存関係を、品質ゲートが通る(グリーンな)状態を保ちながら最新化する手順。
棚卸し → 承認 → カテゴリごとの「更新 → 検証 → コミット」→ PR の順に進める。
承認を得る前に依存関係を変更しない。

## 更新の方針

| 対象                                                   | 更新する範囲                       |
| ------------------------------------------------------ | ---------------------------------- |
| npm パッケージ(ルートと各 workspace の `package.json`) | major を含む最新(0系の版も対象)    |
| GitHub Actions(`.github/**` の `uses:`)                | major を含む最新(0系の版も対象)    |
| Node(`.node-version`)                                  | 同じ major 内の最新(minor / patch) |

- 互換性の検証のために特定の版へ固定している依存は対象外にする。`npm:` alias で宣言しているもの(`@types/react-18`・`typescript-5.0` 等)が当たる。`bun outdated` には最新の major が表示されるが、上げない
- `peerDependencies` の範囲は変えない(利用者に許容する互換範囲であり、版の更新とは別の判断になる)
- 依存同士の互換範囲を外れる場合は、範囲内で上げられる最新の版に留める(例: `typescript` を最新にすると、`typescript` を peer に持つ別の依存の対応範囲を外れる場合)。留めた依存と理由は棚卸しの提示に含める
- `bunfig.toml` の `minimumReleaseAge`(7日)により、公開から7日未満の版はインストールされない。そうした版は今回の対象外とする

## 手順

### 1. 作業場所を決める

1. 作業ディレクトリ(`ai-communication/<作業ディレクトリ>/`)の名前を確認する。指定が無ければ、`.claude/rules/ai-communication.md` に従ってユーザーに確認する(作業場所の判定で、再開かどうかをその作業ディレクトリの result から判断するため)
2. `.claude/rules/worktree.md` の「作業場所の判定」に従う。新しく作業ブランチを切る場合の名前は `chore/green-keeping` とする

### 2. 棚卸しする

- npm パッケージ: ルートで `bun outdated -r` を実行する(ルートと全 workspace を対象にする)。`Update` / `Latest` 列の `*` は、`minimumReleaseAge` により真の最新ではない版であることを示す
- GitHub Actions: `.github/**` の `uses:` に書かれている action ごとに、`tags="$(gh api --paginate repos/<owner>/<repo>/tags --jq '.[].name')" && printf '%s\n' "$tags" | grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | sort -V | tail -1` で、安定版の完全な版タグ(`vX.Y.Z`)のうち最新のものを確認する。終了コードが 0 以外ならタグの取得エラー、終了コードが 0 で出力が空なら該当するタグなし、として区別して棚卸しに記録する。更新後の `uses:` も完全な版タグで参照する(`$/.github/actions/*` はリポジトリ内の composite action のため対象外)
- Node: `versions="$(fnm ls-remote)" && printf '%s\n' "$versions" | grep -E '^v<major>\.' | sort -V | tail -1` で、`.node-version` と同じ major の最新版を確認する。LTS の版は `v26.14.0 (Lithium)` のように、末尾にコードネームが付く。終了コードが 0 以外なら版の一覧の取得エラー、終了コードが 0 で出力が空なら該当する版なし、として区別して棚卸しに記録する
- 前回までに版を留めた依存: 下記「4. カテゴリごとに更新・検証・コミットする」の 2 に従って issue に残した依存を、`gh issue list --repo akky-xxxx/project-ts-items --state open --limit 1000 --json number,title,body,comments` で確認する。上げてよいと判断する条件を満たしたかを確かめ、棚卸しの提示に含める

### 3. 更新方針を提示して承認を得る

棚卸しの結果を、次のカテゴリに分けてまとめて提示し、承認を得てから更新に入る。カテゴリはコミットの単位にもなる。

- 版を揃える必要がある依存(複数の workspace が宣言し、版がずれると誤作動しうるもの。`docs/adr/0001-do-not-use-bun-catalog.md` の「背景」を参照): 依存ごとに1カテゴリとし、その依存を宣言しているすべての workspace を含める。互換性のため同時に上げる必要がある依存(例: `oxlint` と `oxlint-tsgolint`)は同じカテゴリにする
- `playwright`: 更新がある場合は、それだけで1カテゴリにする(下記「4. カテゴリごとに更新・検証・コミットする」の 1 の `test:vrt:server` の書き換えを含む)。画面側の依存と同じカテゴリにすると、VRT の差分が `playwright` の更新(撮影に使うサーバー・ブラウザを含む)によるものか、画面側の依存によるものかを切り分けられない
- 上記以外の npm パッケージ: ルート・workspace ごと(commit の scope に対応する)。major の更新は、同じルート・workspace の minor / patch とは別のカテゴリにする
- GitHub Actions
- Node

カテゴリごとに、依存名・現在の版・更新後の版、更新しない依存とその理由、破壊的変更(`.claude/rules/commit.md` の「破壊的変更」)に当たるかを示す。

### 4. カテゴリごとに更新・検証・コミットする

承認されたカテゴリを1つずつ、次の順で進める。複数のカテゴリの変更をまとめて適用しない(`bun.lock` を手で部分 stage することになるため)。

1. 更新する
   - npm パッケージ: `package.json` の版を書き換え、ルートで `bun install` を実行して `bun.lock` に反映する。版を揃える依存は、宣言しているすべての workspace を同じコミットで更新する(ADR 0001)。公開パッケージの `dependencies` は `^` 付きの範囲を保つ(`.claude/rules/publish-packages.md`)
     - `playwright` を更新する場合は、`website` の `test:vrt:server` に書かれている Docker イメージのタグ(`mcr.microsoft.com/playwright:v<版>-noble`)と `playwright@<版>` も同じ版に書き換え、同じコミットに含める。スクリプト中の版は `bun outdated` では検出されず、書き換えないと VRT の撮影に使うブラウザの版が `playwright` とずれる
   - GitHub Actions: `uses:` のタグを書き換え、`gh actions-lock` で `.github/workflows/actions.lock` を更新する(`.claude/rules/github-actions.md`)
   - Node: `.node-version` を書き換え、使っているバージョンマネージャ(fnm 等)でその版を有効にする
2. 検証する(下記「検証」)。失敗した場合は、原因と対応方針(コードの修正・版を留める等)を提示し、承認を得てから対応する。更新に伴うコードの修正は、意図が別であれば別のコミットにしてよい(`.claude/rules/commit.md`)
   - 検証の失敗を理由に版を留めた依存は、result の `## 申し送り・レビュー観点` に「別 issue 候補」として書く。書く内容は、留めた版、試した版と失敗の内容、未確認の範囲、上げてよいと判断する条件とする。result は git 管理外で作業ディレクトリごとに分かれ、次回の作業からは読まれないため、`.claude/rules/ai-communication.md` の手順7 で issue に残す
   - 検証中に見つかったが今回は扱わない問題(今回の更新の前から出ている lint のヒント、再実行で再現しなかったテストの失敗等)も、`## 申し送り・レビュー観点` に「別 issue 候補」として書く。書く内容は、観測した事象、いつから出ているか(確かめていなければその旨)、今回の更新との関係を切り分けたか(切り分けた方法と結果)とする
   - 検証を実行したら、出力を読んだ時点で、検証の記録をリポジトリ外のスクラッチのファイルに追記する。記録する内容は、カテゴリ、実行したコマンド、exit code、テスト件数、検証したときのツリーの状態(HEAD のコミットと `git status --short --untracked-files=all` の出力)と、判断に使った出力と観測(`next build` の警告とルートごとの描画方式、VRT の差分と表示上の影響、画面での確認の結果等)とする。失敗した場合はその内容も記録し、再実行した場合は、先の失敗と再実行の結果を別の記録として残す。この節の 4 で実行する `bun check-code` も、実行したときの HEAD のコミットとともに同じ記録に追記する。result の `## 確認済みのこと` は、会話の記憶ではなくこの記録から書く(会話が要約されると、検証の詳細が失われるため)
3. `.claude/rules/commit.md` に従って、staged の内容とコミットメッセージを提示し、承認を得てからコミットする
4. そのカテゴリのコミットがすべて済んだら、`git status --short` が空であることを確かめてから、ルートで `bun check-code` を実行する。通ったら、次のカテゴリに進む。result にそのカテゴリで品質ゲートが通ったと書くのは、この実行の結果に限る(2 の検証の後にファイルを変えてコミットしても、2 の記録からは区別できないため)

### 5. PR を作成する

1. 全カテゴリのコミットが済んだら、ルートで `bun check-code` が通ることを確認する
2. `.claude/rules/ai-communication.md` のフローに従い、result の作成・レビュー指摘の解消・retrospective を済ませる
3. 2 で変更が入った場合は、最終状態で `bun check-code` を再実行する。GitHub Actions の変更が入った場合は `gh actions-lock --verify` も再実行する
4. ユーザーに push を依頼する(push はユーザーが行う)
5. push の後、`.claude/rules/pr.md` に従って develop を base に PR を作成する

## 検証

- ルートで `bun check-code` を実行する。exit code だけで判断せず、テスト件数と lint の出力で実際に実行されたことも確認する
- Node を更新したカテゴリでは、`node --version` が `.node-version` と一致することを確認したシェルで `bun check-code` を実行する(一致しないと、更新前の Node で品質ゲートが通ってしまう)
- GitHub Actions を更新したカテゴリでは、CI(`.github/workflows/verify-lockfile.yml`)と同じ `gh actions-lock --verify` が成功することも確認する
- `website` のサーバー側で動く依存(`next` 等)を更新した場合は、`CLAUDE.md` に従って `bunx next build` の警告とルートごとの描画方式も確認する
- `website` の描画に関わる依存を更新したカテゴリでは、`.claude/rules/test.md` の VRT の手順で見た目の変化を確認する
  - 描画に関わる依存は、ブラウザに届く JS・CSS を生成・変換するもの、story の描画に使うもの(描画するデータを返すモックを含む)、VRT の撮影に使うものを指す(例: `next`・`react`・`react-dom`・`next-intl`・`react-hot-toast`、`postcss` とそのプラグイン、`vite`、`storybook`・`@storybook/nextjs-vite`・`@storybook/addon-vitest`、`msw`・`msw-storybook-addon`、`vitest`・`@vitest/browser-playwright`・`playwright`)。lint・型の検査にだけ使う依存(`stylelint` とその設定・プラグイン、`@types/*` 等)は含まない
  - 基準画像は、そのカテゴリの更新を適用する前(上記「4. カテゴリごとに更新・検証・コミットする」の 1 の前)に `test:vrt:update` で作り、更新後に `test:vrt` で比較する
  - `playwright` を更新したカテゴリでは、`test:vrt:server` を更新後の版で起動し直してから `test:vrt` を実行する。差分の出た story は、`playwright` の更新による差分として画像で確かめ、観測した差分と表示上の影響(意図しない崩れの有無)を result に書く。原因を Chromium の版などに帰属させるのは、その根拠を確認できた場合に限る
- `website` の `package.json` が宣言する依存を含むカテゴリでは、そのカテゴリのコミットの前に、品質ゲートや VRT で担保できない画面の表示・操作(story の無い画面、ページの遷移等)を確認する。確認は、ルートで `bun --filter website dev:next` を実行して `website` を起動し、Claude in Chrome で行う。確認が終わったら、起動したプロセスを止める
  - worktree に `website` の `.env.local` が無い場合は、起動の前に `bun setup:env` で生成する(`.claude/rules/worktree.md`)
  - 起動の前と後で `git status --short --untracked-files=all` と `git diff` の出力を比べ、起動によって追跡対象のファイルが変更されていないことと、gitignore 済みでない未追跡のファイルが増えていないことを確認する(`next build` だけでは、`next dev` の起動時にだけ行われる処理を通らない)。`--untracked-files=all` を付けないと、既にある未追跡のディレクトリの中に増えたファイルが、ディレクトリの1行にまとめられて比較に現れない。gitignore 済みのファイル(`.next/` 配下の開発用の出力等)はこの比較に現れないため、確認の対象外になる
- 上記の VRT・画面での確認をしなかった場合は、その理由を result に書く

## やらないこと

- 承認を得る前に `package.json`・`bun.lock`・`.github/**`・`.node-version` を変更すること
- 検証用の alias(`npm:` alias)の版、`peerDependencies` の範囲、Node の major を変えること
- 品質ゲートが失敗したまま次のカテゴリに進むこと
