import createNextIntlPlugin from "next-intl/plugin"

import type { NextConfig } from "next"

const withNextIntl = createNextIntlPlugin()

const nextConfig = {
  // next dev が AI エージェント向けの AGENTS.md を自動生成しないようにする
  agentRules: false,
  trailingSlash: true,
} satisfies NextConfig

export default withNextIntl(nextConfig)
