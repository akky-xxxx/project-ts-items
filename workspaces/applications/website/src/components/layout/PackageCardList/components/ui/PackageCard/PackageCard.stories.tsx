import { createTranslator, useLocale } from "next-intl"

import { PACKAGE_MASTER } from "../../../../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../../../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { DummyForStorybook } from "../../../../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { renderLineBreak } from "../../../../../../utilities/renderLineBreak/renderLineBreak.tsx"
import { PackageCard } from "./PackageCard.tsx"

import type { PackageCardProps } from "./types.ts"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { FC } from "react"

/** T.rich で改行を渡す例。自己終了タグ(`<br/>`)はタグとして解釈されないため `<br></br>` と書く */
const descriptionMessages = {
  en: { description: "First line<br></br>Second line" },
  ja: { description: "一行目<br></br>二行目" },
} as const

const Localized: FC<PackageCardProps> = (props) => {
  const locale = useLocale()
  const translateDescription = createTranslator({
    locale,
    messages: descriptionMessages[locale],
  })

  return (
    <PackageCard
      {...props}
      descriptionNode={translateDescription.rich("description", { br: renderLineBreak })}
    />
  )
}

const meta = {
  component: PackageCard,

  argTypes: {
    descriptionNode: {
      control: false,
      description: "パッケージの説明。改行は t.rich の `<br></br>` タグで表す",
    },
    headingTag: { description: "パッケージ名の見出し要素(h2〜h6)" },
    innerLinkHref: { description: "カード全体のリンク先(サイト内のパス)" },
    isDescriptionClamped: { description: "説明を2行で省略するか" },
    packageName: { description: "バージョンの取得に使うパッケージ名(@ts-items/ を除く)" },
    packageNameText: { description: "パッケージ名(見出し・リンクのアクセシブルネーム)" },
  },
  args: {
    descriptionNode: "{descriptionNode}",
    headingTag: "h2",
    innerLinkHref: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/`,
    packageLogoNode: <DummyForStorybook label="P" />,
    packageName: PACKAGE_MASTER["oxlint-config"].name,
    packageNameText: `${PROJECT_NAME}/${PACKAGE_MASTER["oxlint-config"].name}`,
  },
  render: (args) => <Localized {...args} />,
} satisfies Meta<typeof PackageCard>

export default meta

type Story = StoryObj<typeof meta>

export const En: Story = {
  globals: {
    locale: "en",
  },
}
export const Ja: Story = {
  globals: {
    locale: "ja",
  },
}
