export const CONFIG_NAMES = {
  baseConfig: "Base config",
  nextConfig: "Next config",
  reactConfig: "React config",
  storybookConfig: "Storybook config",
  vitestConfig: "Vitest config",
} as const satisfies Record<string, string>
