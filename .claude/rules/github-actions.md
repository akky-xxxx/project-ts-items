---
paths:
  - ".github/**"
---

# GitHub Actions

- action はタグで参照し、SHA の固定は `gh actions-lock` で `.github/workflows/actions.lock` に記録する(workflow を変更したら `gh actions-lock` を実行。CI の `verify-lockfile` で検証され、`bun check-code` には含まれないため、push 前に `gh actions-lock --verify` でも確認する)
  - `bun check-code` は workflow の `run` のコマンドを実行しない。knip は GitHub Actions プラグインで `run` のコマンドを解析するが、直接呼び出したバイナリを任意として扱い、未宣言・未知のコマンドを報告しない(`package.json` の `scripts` に書いた同じ呼び出しは Unlisted binaries として報告される。`node_modules/.bin/<name>` と明示した呼び出しは `run` でも報告される)。`bunx <name>` と、存在しないスクリプト名を指定した `bun run <name>` は、`run`・`scripts` のどちらに書いても報告されない(いずれも knip 6.52.0 で確認)。knip が通ったことを `run` の検証の根拠にせず、`run` を抜き出してスクラッチで実行するなどして確かめる(抜き出して実行する場合の扱いは `.claude/rules/ai-communication.md` の「設計フェーズに入る条件」を参照)
- 共通手順は `.github/actions/*` の composite action にし、`$/.github/actions/<name>` で参照する
- workflow の最上位は `permissions: {}` にして job ごとに必要な権限だけ付与し、checkout は `persist-credentials: false` にする
- check workflow の `paths` には、その workspace 自身に加え、lint / test で参照する他 workspace のファイル(共有パッケージは `dist/` の生成元である `src/**`・`package.json`・`tsconfig.build.json`・`tsconfig.json`、`@ts-items/configurations` は参照するディレクトリと `exports`・`bin` を定義する `package.json`)と、ルートの `package.json`(CI の `bun install` が `prepare` / `prepare:build` で共有パッケージの `dist/` を生成するため)を含める
- workflow に job を追加・変更する場合は、その job が失敗したときに人が気付く箇所(merge 前の確認手順等)と、復旧に使う再実行の範囲を設計に含める。後続の検証(`bun install --frozen-lockfile` を実行する check workflow 等)が、その失敗を検出するとは限らない。再実行の範囲は GitHub の再実行の挙動から決める。失敗した job の再実行(「Re-run failed jobs」・`gh run rerun <RUN_ID> --failed`)は、同じ run で失敗したほかの job(`publish` 等)も再実行する。失敗した job の再実行と特定の job の再実行(Jobs 一覧から個別に行う、または `gh run rerun --job <JOB_ID>`。`<JOB_ID>` は `gh run view <RUN_ID> --json jobs` の `databaseId`)は、その job に依存する後続の job も再実行し、再実行に含まれない job は前回の出力を引き継ぐ。run 全体の再実行(「Re-run all jobs」・`gh run rerun <RUN_ID>`)は前段の job も実行し直すため、その出力が前回と同じになるとは限らず、対象の job が実行の条件を満たさなくなることがある
