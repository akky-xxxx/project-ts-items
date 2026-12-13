#!/usr/bin/env bun
// 実行したディレクトリの workspace を検査し、宣言されていない `@ts-items/*` の import があれば exit 1 で終わる
import { checkWorkspaceDependencies } from "./checkWorkspaceDependencies/checkWorkspaceDependencies.mts"

const messages = await checkWorkspaceDependencies(process.cwd())
const [firstMessage] = messages

if (firstMessage !== undefined) {
  process.stderr.write(`${messages.join("\n")}\n`)
  process.exitCode = 1
}
