import createNextIntlPlugin from "next-intl/plugin"

import type { NextConfig } from "next"

const withNextIntl = createNextIntlPlugin()

const nextConfig = {
  // next dev が AI エージェント向けの AGENTS.md を自動生成しないようにする
  agentRules: false,
  experimental: {
    // next dev が AGENTS.md に upgrade reminders のブロックを書き込まず、AI エージェントが実行した next dev / next build を reminder で止めないようにする
    agentUpgrade: false,
  },
  trailingSlash: true,
} satisfies NextConfig

export default withNextIntl(nextConfig)
