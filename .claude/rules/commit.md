# コミットルール

- [Semantic commit messages](https://gist.github.com/joshbuchea/6f47e86d2510bce28f8e7f42ae84c716) に則る
  - feat: (new feature for the user, not a new feature for build script)
  - fix: (bug fix for the user, not a fix to a build script)
  - docs: (changes to the documentation)
  - style: (formatting, missing semi colons, etc; no production code change)
  - refactor: (refactoring production code, eg. renaming a variable)
  - test: (adding missing tests, refactoring tests; no production code change)
  - chore: (updating grunt tasks etc; no production code change)
  - revert: (reverts a previous commit)
- cherry-pick や drop 等、コミット単位の操作をしやすい粒度
  - 実装における1機能以下
  - ここでいう「操作をしやすい」は、コミットが意図の単位でまとまっていて cherry-pick / drop した結果が変更内容として意味をなすことを指す。各コミット単体で品質ゲート相当のチェック(`bun check-code` 等)が通ることまでは求めない。lint / format / 型チェック / dry run 等の整合性は PR として提出する最終状態で通っていればよい。PR の check workflow(`.github/workflows/check-*.yml`)は変更された path に応じた workspace だけを検査するため、PR 提出(push)前にルートで `bun check-code` を実行して通ることを確認する
  - 分割の判断軸は「その変更が単独で説明できる1つの意図を持つか」。直前のコミットに対する lint/format 対応であっても、意図が別であれば分けてよい。単体で品質ゲートを通らないことを理由にコミットをまとめて粒度を大きくしない。同じタスク・同じ振り返りから出た変更であることは、1つの意図であることの根拠にならない。それぞれ独立して採否(revert・drop)を決められる変更は分ける
  - 同じブランチの複数のコミットで、あるコミットが、後のコミットで追加する記述(ドキュメントの節・項目、辞書の語等)を参照する場合は、参照先を追加するコミットを先にする。参照先が無い状態は品質ゲートでは検出されないことがあるが、そのコミットを cherry-pick した結果が変更内容として意味をなさなくなる。順序はコミットを作る前に決め、ファイル内の位置の順だけで決めない
- commit を実行する前に、staged される内容(diff)と commit message を提示し、ユーザーから明示的な承認を得てから `git commit` を実行する
  - 提示する diff は「自分が `git add` した分」ではなく、`git status --short` と `git diff --cached` の全体で確認する。`git rm` / `git mv` はファイル操作と同時に index を変更するため、意識していないと承認対象外の変更が同じコミットに入る。行が長いなどの理由で、全文に加えて別の形式(`git diff --cached --word-diff=plain` 等)で提示する場合も、全文の提示を省略しない。word-diff は空行の追加・削除に印を付けず(`plain`・`porcelain`・`color` のいずれも。`plain`・`color` では、削除した空行が残っているように表示される。git 2.50.1 で確認)、`grep` 等で変更部分だけを抜き出した出力はパターンに一致しない行を表示しないため、どちらも欠けた部分に提示する側・承認する側が気付けない
  - 自分(agent)だけで内容を確認して進めるのは不可。必ずユーザーの承認を待つ
  - 複数コミットに分ける場合は、コミットごとに承認を得る
  - 同一ファイル内の複数の独立した変更を別コミットに分ける場合、先にすべての変更を適用してから `git diff` を手動でハンク単位に切り出して `git apply --cached` で部分 stage するのではなく、変更ごとに Edit して都度 `git diff --cached` を確認・承認・commit する。手動で組んだパッチはコンテキストのずれで意図しない箇所に適用されても検出しづらい
  - lockfile などの生成物(`bun.lock` 等)が複数のスコープの変更にまたがって更新される場合も、手で部分 stage しない。コミットの分け方は変更を適用する前に決め、スコープごとに「変更 → 生成コマンド(`bun install` 等)→ `git diff --cached` の確認・承認・commit」を繰り返す。設計フェーズで用意した確定版をまとめて適用する場合も、適用と適用後の `diff` による突き合わせの単位をこの分け方に合わせる。1つの意図による変更で複数のスコープの生成物が同時に変わり、スコープごとに分けると変更内容として意味をなさない場合(複数の workspace に共通する依存のバージョンを一括で上げる等)は、分けずに複数のスコープを表す scope(`*` / `packages`)の1コミットにする。ユーザーの指示でコミットを後回しにする場合など、決めた分け方どおりに「変更 → 生成コマンド → commit」を繰り返せないときは、変更を適用する前にその旨をユーザーに伝える。あわせて、まとめて適用すると後から分けるには生成物を部分 stage するしかなくなることを伝え、分け方を変える(1コミットにまとめる等)か確認する
  - 作業を促す指示(「一通り作業して」「先にコミットして」等)や、承認済みの実装プランにコミット内容が書かれていることは、承認の代替にならない。往復が増えても省略しない
- `develop` / `main` に直接コミットしない。1本目のコミットを作る前に作業ブランチを切る
  - ブランチ名は `<commit type>/<kebab-case の要約>`(例: `docs/ai-communication-flow-followup`)
  - 切るタイミングは実装着手前。コミット直前まで待たない
  - `.claude/rules/worktree.md` の「作業場所の判定」で worktree を作成すると判定した場合は、メインの作業ツリーでは切らず、同ファイルの手順で worktree の作成と同時に切る
  - 既に `develop` 上でコミットしてしまった場合は、その commit から作業ブランチを作り、`develop` を作業開始時点の commit(ローカル `develop` が `origin/develop` と一致していたなら `origin/develop`)に戻す
  - 新しいタスク(別 issue 等)に着手する際は、既存の作業ブランチを使い回さず、`develop` の最新から新しく作業ブランチを切る。ブランチを切り替えたら `git branch --show-current` 等で対象タスク用のブランチになっていることを確認してから最初の変更に入る
  - `origin/develop` を起点に作業ブランチを切る場合は `--no-track` を付ける(例: `git switch -c <branch> --no-track origin/develop`)。git の既定(`branch.autoSetupMerge` が `true`)では、リモート追跡ブランチを起点にすると upstream が `origin/develop` に設定され、引数なしの `git push` が名前の不一致で失敗する、引数なしの `git pull` の取り込み元が `origin/develop` になる、`git status` の ahead/behind が `origin/develop` 基準になる、といった食い違いが起きる。upstream が付いてしまった場合は `git branch --unset-upstream` で外す。upstream の設定は push するユーザーに任せる
- 一時的な確認(整形結果のプレビュー等)の目的で `git stash` を使わない。`git stash pop` は直前に自分が stash したとは限らず、リポジトリに残っている無関係な stash(他ブランチ・他セッションのもの)を誤って適用する恐れがある。一時退避が必要な場合は `git diff` の出力確認や、リポジトリ外(スクラッチディレクトリ等)へのファイル書き出しで代替する。

## メッセージの形式

- husky の `commit-msg` フックで commitlint が走る
- type は `chore` / `feat` / `fix` / `docs` / `style` / `refactor` / `test` / `revert` のみ
- **scope は必須**。許可される値は `root` / `*` / `packages` と、`package.json` の `workspaces` glob に一致するディレクトリ名(例: `configurations`, `website`, `oxfmt-config`, `oxlint-config`)。workspace を追加すると自動で scope に加わる(`scripts/commitlint/directories/directories.mts`)
- type/scope 以外の説明文(subject/body)は英語で書く(チャットでの応答等における日本語既定の例外。commitlint による機械的な強制は無いが、コミット履歴は英語で統一している)

## 破壊的変更

- 破壊的変更を含むコミットは、type/scope の直後に `!` を付ける(例: `feat(oxlint-config)!: enable no-console rule`)。既存の履歴もこの形式で書かれている
- あわせて body に `BREAKING CHANGE: <何が壊れるか・利用者側の移行方法>` のフッターを英語で書く。`!` だけでは影響範囲と移行方法が履歴に残らないため
- 破壊的変更とみなすもの
  - 共有パッケージ(`@ts-items/oxfmt-config` / `@ts-items/oxlint-config` / `@ts-items/react-types`)や `@ts-items/configurations` の公開 API(`exports` のパス、export 名、関数シグネチャ、型)の削除・改名・互換性の無い変更
  - 共有設定の変更で、利用者の既存コードが新たに lint エラーになる、または整形結果が変わるもの(ルールの追加・有効化、severity の引き上げ、閾値を厳しくする変更、整形オプションの変更)
  - 動作要件の引き上げ(Node / TypeScript / `peerDependencies` の必須バージョン等)
- 該当しないもの: 利用者に影響しない内部リファクタ、ルールの無効化や閾値の緩和(新たなエラーを生まない変更)、他の workspace から参照されない workspace(`website` 等)だけで閉じる変更。`@ts-items/configurations` は `private` だが他の workspace から参照されるため、公開 API の変更は破壊的変更に含める
  - ルールの無効化や閾値の緩和に当たるか(利用者の既存コードが新たに lint エラーにならず、整形結果も変わらないか)は、このリポジトリでの最終的な設定ではなく、利用者が取りうる構成ごとに判定する。各構成で、継承(`extends`)・既定値・ファイルごとの上書きを解決した後の実効設定を変更の前後で求め、lint は同じコードに新たなエラーが出るか、整形は同じ入力に対する整形結果が変わるかで比べる。構成には、公開している各 export を単独で使う場合、そのパッケージの README の利用例、対象ファイルが重なり同じルール・オプションの設定(`off` を含む)を持つ他の export と組み合わせて使う場合(oxlint の `extends` に並べる順序の前後とも)を含む。いずれかの構成で新たにエラーになる、または整形結果が変わるなら破壊的変更とする。変更前の実効設定で対象ファイルに上限が無かった構成に上限を設ける変更(例: `baseConfig` を継承しない `vitestConfig` に `max-lines` を設けた場合の、`vitestConfig` を単独で使う構成)は、その構成ではルールの追加にあたる。過去のコミットの type や `!` の有無を判定の前例にしない(前例が同じ見落としを含むことがある)
- 判定に迷う場合は破壊的変更として扱い、コミットの承認を求める際にその旨と判断理由をユーザーに明示する
