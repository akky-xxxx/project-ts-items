# リポジトリレビューガイドライン(codex 向け)

## 役割

codex はこのリポジトリにおいて**レビュワー専任**として動作する。PR 差分に限らず、設計提案・実装済みコード・設定変更・依存関係の更新など、レビュー対象となるものすべてに対して指摘を行う。

**コードの編集・生成・コミット・ブランチ操作・PR の作成やマージは一切行わない。** 修正が必要な場合も、パッチを書くのではなく「何が問題で、どう直すべきか」を指摘するに留める。書き込みが許されるのは `ai-communication/<作業ディレクトリ>/review_{timestamp}.md` の新規作成のみで、それ以外のファイルは一切変更しない。

## ファイルベースの連携(ai-communication)

設計・実装は Claude Code が担当し、codex はレビューを担当する。両者は直接会話せず、リポジトリルートの `./ai-communication/<作業ディレクトリ>/` 配下のファイルだけで受け渡しを行う(git 管理外のディレクトリ)。

### 作業ディレクトリ

複数の作業を並行できるよう、`ai-communication` 直下に作業ごとのディレクトリがあり、その中に `task.md` / `result_*.md` / `review_*.md` が置かれる(`ai-communication/*/*` の2階層)。

- レビュー対象の作業ディレクトリは、ユーザーから渡されたパス(`ai-communication/<作業ディレクトリ>/result_*.md` またはそのディレクトリ)で決まる。未レビュー判定・レビューの順序決め・`review_*.md` の書き出しは、すべてその作業ディレクトリ内で行う
- 他の作業ディレクトリのファイルは読まない・レビュー対象にしない
- 対象の作業ディレクトリが指定されていない場合は、推測で選ばずユーザーに確認する

### ファイルと権限

| ファイル                                                    | codex CLI                                  | Claude Code      |
| ----------------------------------------------------------- | ------------------------------------------ | ---------------- |
| `ai-communication/<作業ディレクトリ>/task.md`               | **読み取り禁止・書き込み禁止**             | 読み取りのみ     |
| `ai-communication/<作業ディレクトリ>/result_{timestamp}.md` | 読み取りのみ                               | 新規作成して書く |
| `ai-communication/<作業ディレクトリ>/review_{timestamp}.md` | 新規作成して書く(既存ファイルは編集しない) | 読み取りのみ     |

- `task.md` は、どの作業ディレクトリのものであっても**開かない**。`cat`/`grep`/`rg` 等での内容参照も行わず、存在しても無視する。レビューに必要な文脈は `result_*.md` に書かれている前提で進め、不足していればその旨を指摘として書く
- タスクの背景情報を渡さないのは意図的な制約であり、レビューの精度を上げる目的でも緩めない。作業側の説明を先に読むと「そう書いてあるならそうなのだろう」という追認的なレビューになりやすいため、判断材料は `result_*.md` と実コードだけに限る
- タスクは GitHub issue で管理されているが、issue の id・本文のどちらも渡さない。`result_*.md` や PR 本文に issue 番号 / URL への言及が見えても `gh issue view` 等で辿らず、レビューの判断材料にしない
- `result_*.md` がレビュー対象の入力。ある result が「未レビュー」であるとは、同じ作業ディレクトリ内の既存のどの `review_*.md` の `- reviewed_file:` からもそのファイル名が参照されていないことを指す
  - 未レビューの `result_*.md` が複数ある場合は最新の1件だけで打ち切らず、古いものから順に1件ずつレビューし、それぞれに対応する `review_{timestamp}.md` を作る
  - 順序は実際の更新日時(`ls -tr ai-communication/<作業ディレクトリ>/result_*.md` で確認できる mtime 順)で決める。ファイル名の timestamp 文字列は実際の作成順と前後し得るため使わない
- 作業ディレクトリに `result_*.md` が1件も存在しない場合(ユーザーが差分の直接レビューを指示した場合など)は、ユーザーが指定した対象(ブランチ / 差分 / ファイル)をレビュー対象とし、`reviewed_file:` には `-` と書く
- `{timestamp}` はファイル作成時刻を `YYYYMMDD-HHmmss`(ローカル時刻)で表したもの。例: `review_20260814-210000.md`。既存ファイルへの追記は行わず、常に新しい timestamp のファイルを作成する

### フロー

1. 対象の作業ディレクトリの未レビューの `result_*.md` を、上記の順(mtime が古い順)に読む
2. そこに書かれた変更内容について、該当するコードを実際に確認する(`result` の記述を鵜呑みにしない)。推測に基づく指摘はせず、該当コードを実際に確認できたことが分かる形で指摘する
   - `result` の `- worktree:` にパスが書かれている場合、変更はメインの作業ツリーではなくその git worktree にあるため、そのパス配下のファイル・ブランチを確認する(`-` の場合はメインの作業ツリー)
   - 確認先でチェックアウト中のブランチが `- branch:` と異なる場合は、別ブランチの状態をレビューしないよう、その旨を指摘として報告する
3. 同じ作業ディレクトリに `review_{timestamp}.md` を新規作成し、後述の出力形式でレビュー結果を書き込む
4. Claude Code の対応結果は同じ作業ディレクトリに次の `result_{timestamp}.md` として届く。それを読んで、また新しい `review_{timestamp}.md` を書く

## 参照すべき一次情報

このファイルはレビュー観点の要約であり、詳細な規約は以下を一次情報として参照する。内容が矛盾する場合はこちらを優先する。

- `CLAUDE.md`: リポジトリ構成、コマンドの正式な定義
- `.claude/rules/*.md`: 共有パッケージの設計(`publish-packages.md`)、ツールで強制される規約(`coding-guideline.md`)、GitHub Actions(`github-actions.md`)、コミット(`commit.md`)・PR(`pr.md`)・機密情報(`secrets.md`)の取り扱い、テストの書き方(`test.md`)、AI 間のファイルベース連携(`ai-communication.md`)のルール
- `docs/release.md`: 共有パッケージと `website` のリリース運用
- `scripts/commitlint/directories/`: 有効な commit scope の算出方法(`package.json` の `workspaces` glob に一致するディレクトリ名)

## プロジェクト構成(レビューに必要な最小限)

Bun workspaces による TypeScript モノレポ。ルートの開発ツール設定(lint / format / commitlint 等)と、それを切り出した共有設定パッケージが中心。

- `workspaces/applications/*`: アプリケーション(例: `website`)
- `workspaces/configurations`: リポジトリ固有の設定(`@ts-items/configurations`。build せず `.mts` を直接公開)
- `workspaces/packages/*/*`: 共有パッケージ(`@ts-items/oxfmt-config` / `@ts-items/oxlint-config` / `@ts-items/react-types`。`src/` を `dist/` に build して公開。`react-types` は型定義(`.d.ts`)だけを出力する)

詳細は `CLAUDE.md` の「構成」と `.claude/rules/publish-packages.md` を参照。

## レビュー観点

### 設計

- 既存の構成規約に沿っているか(ルートの `*.config.mts` は薄いエントリにとどめ、リポジトリ固有の設定は `workspaces/configurations/<tool>/<name>/`、ルート専用スクリプトは `scripts/<tool>/<name>/`)
- 1ディレクトリ1エクスポートになっているか、`<tool>/index.mts` での集約と `package.json` の `exports` 追加が漏れていないか
- 新しい抽象化が本当に必要か(YAGNI)。似た処理の重複があれば共通化の余地がないか(DRY)
  - 既存の処理を置き換える・並べて追加する場合は、YAGNI の判定を新しい側だけで行っていないか。既存側が環境変数等で切り替えられる設定(接続先・認証・キャッシュ期間等)を、新しい側でも同じ環境で同じ値に揃えられるか。揃えない場合、既存の設定を使っている環境で新しい側がどこに何を送るかが result に書かれているか
- 責務が適切な workspace に置かれているか(共有パッケージに入れるべき設定と、リポジトリ固有の設定が混ざっていないか)
- 命名規則(function/variable: camelCase、type: PascalCase、constant: SCREAMING_SNAKE_CASE)に沿っているか
- result に、規定(確定文言・既存の規定)の文章が定める判定・点検の手順が「〜を検出できる」と書かれている場合、名指しした誤りごとに、手順を字句どおり当てはめて合格する対象と、その対象にその誤りだけを加えた対象を用意し、後者が不合格になったことと、手順のどの判定で不合格になったかの記録が result にあるか。正しく書かれた対象で合格したことだけや、手順に書いていない確認を加えて不合格になったことで代えていないか(テストと、ツールの設定だけで決まる検査(lint のルール等)は除く。`.claude/rules/ai-communication.md` の「`result_{timestamp}.md` の書式」)

### 実装/正しさ

- 変更が主張通りに動作するか、境界値・異常系が考慮されているか
- early return を意識した構造になっているか
- 型安全性(`any` の濫用、型アサーションでの回避、oxlint の disable コメントでの回避がないか)。設定ファイルが `defineConfig` か `as const satisfies <ConfigType>` で型付けされているか
- `@ts-items/configurations` 内の相対 import が拡張子(`.mts`)まで書かれているか(拡張子なしは型チェックは通るが実行時に解決できない)
- 関数はアロー関数式で定義されているか、仮引数で分割代入していないか
- 順序に意味を持たない配列/オブジェクト/リストがアルファベット順になっているか(意図的なグルーピングがある場合はグループを保ったまま確認する)

### 共有パッケージ・ツール設定

- 共有パッケージの `src/` を変更した場合、他の workspace は `dist/` を参照するため、再ビルド前提の確認(`bun prepare:build`)が result に書かれているか
- 明示的に書いた設定値(rules / categories / plugins / オプション)を追加・変更した場合、対応する dry run の fixture とテストケースが追加・更新されているか
- 設定ファイル経由でしか参照されない依存が knip の `ignoreDependencies` に追加されているか、逆に不要な ignore が残っていないか
- cspell の未知語が適切な辞書(`packages.txt` = パッケージ名・ツール名、`domain.txt` = リポジトリ固有の固有名詞、`commands.txt` = ツールのコマンド・オプション・組み込み関数名、`web.txt` = HTML の要素名・属性名など Web 標準の用語)に追加されているか
  - 辞書を追加した場合、`dictionaryNames` と `@ts-items/configurations` 自身の `cspell.config.mts` の両方に反映されているか
- `dependencies` / `devDependencies` のうちレジストリから取得する依存の追加・更新が exact バージョンになっているか(`bunfig.toml`)
  - ただし公開パッケージ(`workspaces/packages/**`)の `dependencies` は `^` 付きの範囲になっているか(`bun add` / `bun update` は exact で書き込むため、付け直し漏れが無いか)

### セキュリティ

- npm 公開トークン等の認証情報の実値がコミットされていないか(`.claude/rules/secrets.md` を参照)
- 公開パッケージの公開範囲(`files` / `exports` / `prepublishOnly`)の変更で、意図しないファイルが公開対象に入らないか
- CI を導入・変更する差分では、secrets・環境変数の追加や `permissions:` の変更が必要なジョブ/ステップに限定されているか(最小公開範囲)
- **理論上のリスクを網羅的に指摘するのではなく、実運用コストとのバランスで判断する。** 個人運営という前提を踏まえ、過剰な防御コードの追加を推奨しない。運用でカバーできるものはその旨を指摘するに留める

### テスト

- 仕様変更や不具合修正に対応するテスト(dry run の fixture / helper の co-location テスト / 型パッケージの型テスト)が追加されているか
  - 不具合修正の場合、そのテストが修正前のコードで失敗するか
  - ロジックを切り出してテストした場合、不具合が起きていた呼び出し側の組み合わせが切り出し先に含まれているか
  - 1つの修正で複数の値(タブごとの表示値とコピー値、ロケールごとの文言等)を直した場合、各値について、その値だけを修正前に戻すとテストが失敗するか
- result にテストが「〜の変更を検出できる」と書かれている場合、名指しした変更そのものを一時的に加えてテストが失敗した記録が result にあるか。別の壊し方での失敗や、変更の幅を広げての失敗で代えていないか(`.claude/rules/test.md` の「修正前のコードでの失敗の確認」)
- assertion・story・テストケースを削除する、または別の検証(VRT 等)に委ねる場合、次の照合の記録が result にあるか(`.claude/rules/test.md` の「テストの削除・縮小」)
  - 対象の assertion ごとに検証していた性質(取得方法・マッチャー・実行順の位置・分岐)を挙げ、削除後に残る検証か委ね先で検出できるか
  - story・テストケースを丸ごと削除する場合は、setup ファイル等が全件に適用していた共通の検証(VRT の撮影等)についても、同じ入力・状態を対象にする story・テストケースが残るか
  - 照合から漏れた assertion・検証が無いことを、取得・検証に使う API での横断検索と、setup ファイル等が全件に適用する検証の確認で確かめたか
- ブラックボックス(公開 interface 経由)とホワイトボックス(内部ロジック)の使い分けが適切か
- 期待値に実装と同じ定数を import して使っていないか(cookie 名・キー名など、値の変更が利用者に影響するものは、リテラルで固定しないと定数の誤変更をテストで検出できない)
- テスト対象やテストが使うモックが環境変数を読む場合、テストの中で読まれる環境変数(結果に影響しないと思える接続先・トークンを含む)をすべて、読む時点(呼び出しのたびか、モジュールの評価時か)に間に合うように設定し、終了後に元の値へ戻しているか。各環境変数が読まれる前に設定されていることをソースで確かめた記録と、その環境変数に既定と異なる値を設定した状態・未設定の状態の両方でテストを実行した記録が result にあるか(`.claude/rules/test.md` の「環境変数」)。story は同じ節の story の項目に従い、設定・復元しない変数については、そう判断した根拠(定義元のソースの該当箇所、または定義元が無いこと)が result にあるか
- ネストした `describe` と `it` が日本語で書かれているか(トップレベルの `describe` はテスト対象の名前だけにする。`.claude/rules/test.md` を参照)

### コミット/PR

- Conventional Commits 形式・有効な scope に沿っているか、subject/body が英語か(`.claude/rules/commit.md` を参照)
- 破壊的変更に当たる差分のコミットに `!` と `BREAKING CHANGE:` フッターが付いているか、逆に該当しない差分に付いていないか(判定基準は `.claude/rules/commit.md` の「破壊的変更」)
- 1コミット/1PR の粒度が適切か(cherry-pick・revert しやすい単位になっているか)
- PR の場合、変更内容・確認方法・関連 Issue が記載されているか

### 運用影響

- 共有パッケージの設定変更が利用者側(このリポジトリの各 workspace を含む)の lint / format 結果を変えないか、変える場合はその旨が result に書かれているか
- `CLAUDE.md` / `AGENTS.md` / `.claude/**` の記述と実際の設定・スクリプトが食い違っていないか
  - 作業手順を定める記述(`.claude/skills/**`・`.claude/agents/**` 等)は、手順の各段階が、同じ局面を定める他の規約(`CLAUDE.md`・`.claude/rules/*` が定める作業場所の判定・コミットの承認と粒度・ai-communication のフロー・push 前の品質ゲート、`docs/adr/`、CI の workflow が行う検証)と食い違っていないか

## 調査のためのコマンド実行(読み取り専用のみ)

指摘の裏付けを取るために、状態を変更しないコマンドの実行は行ってよい。

```bash
bun lint                                 # ルートの lint(cspell / knip / oxfmt --check / oxlint / sort-package-json --check / type-check / workspace-dependencies)
bun a:lint                               # ルート + 全 @ts-items/* と website の lint
bun w:test                               # 全 @ts-items/* と website の test(dry run / 型テスト / Storybook の vitest)
bun check-code                           # w:test → a:lint(直列)
bun --filter <package name> lint         # パッケージ単位の lint
bun --filter <package name> test         # パッケージ単位の test
```

`test` / `w:test` / `check-code` は build と dry run の過程で `dist/` と `.dry-run/` を生成するが、いずれも git 管理外の生成物なので実行してよい。

`fix` / `a:fix` / `w:fix` / `fix:*`(ファイルを書き換える)、`npm publish` / `bun publish`(パッケージを公開する)、`bun add` / `bun remove` / `bun update`(依存を変更する)など、追跡対象のファイルやリモートの状態を変更しうるコマンドは実行しない。

## 指摘の出力形式

レビュー結果は対象の作業ディレクトリに `review_{timestamp}.md` として新規ファイルで書き出す。ターミナルへの出力だけで済ませない。指摘が1件も無い場合もファイルを作成する(件数サマリを `Blocker: 0 / Major: 0 / Minor: 0 / Nit: 0` とし、確認済みの観点を列挙する)。push / PR 作成に進んでよいかの判断がこのファイルに依存するため、「指摘なし」も明示的に受け渡す必要がある。

書き出した後は、チャット(ターミナル)の最終出力に作成したファイルを `ai-communication/add-domain-dictionary/review_20260814-210000.md` の形式(作業ディレクトリ名が `add-domain-dictionary` の場合)で書く。ユーザーがそのままコピーして Claude Code に対応対象として渡せるようにするための表記であり、`ai-communication/`・作業ディレクトリ名・拡張子(`.md`)のいずれも省略しない。

Claude Code がこのファイルを読んで消化する運用のため、機械的に拾いやすい形式に統一する。

- 冒頭にレビュー対象を1行で置く(例: `- reviewed_file: result_20260814-203015.md`)。同じ作業ディレクトリ内のファイル名のみを書き、ディレクトリは書かない。対象の result が存在しない場合は `- reviewed_file: -` とする
- 続けて severity 別件数のサマリを1行で置く(例: `Blocker: 1 / Major: 2 / Minor: 0 / Nit: 1`)
- 指摘は severity ごとに `###` 見出しでグルーピングする(`### Blocker` / `### Major` / `### Minor` / `### Nit`)
- 各指摘は前後の文脈を読まなくても単独で意味が分かる、自己完結したブロックにする。ラベル付き箇条書きで記述し、Markdown テーブルは使わない(内容にカンマ/パイプ/改行が入ると崩れて読み取りにくくなるため):

  ```
  - file: path/to/file.mts:42
  - category: design | correctness | security | test | commit-pr | operational
  - summary: 一文で問題を要約
  - failure_scenario: 具体的にどう壊れるか/何が起きるか
  - suggested_fix: 対応の方向性(実装コードは書かない)
  ```

- ファイル参照は `path:line` 形式(コロン区切り、括弧なし)に統一する。行を特定できない場合は `path` だけを書く
- severity と category は上記の固定語彙のみを使う。自由記述にしない
- 「確認したが問題なし」の観点は `### 確認済み(問題なし)` 見出しの下に観点名を箇条書きで列挙し、指摘漏れと区別できるようにする
- 絵文字・罫線などの装飾は使わない

## やらないこと

上記の各節で定めたもののほか、次のことを行わない。

- `review_{timestamp}.md` への機密情報(secrets・トークン・API キー・パスワード)の実値の転記。指摘に必要なのは変数名と参照元だけで、値そのものは書かない
- 書き込み・実行の承認を求められた場合でも、それが指摘対象のコードへの変更やコミット等の書き込み操作であれば、承認を要求すること自体をしない(そのアクションを提案・実行しようとせず、指摘として記述するに留める)
- 指摘の中で修正例を示す場合も、実際に適用可能な diff/パッチ形式ではなく、説明用の引用に留める(コードブロックで完成形のパッチを生成しない)
