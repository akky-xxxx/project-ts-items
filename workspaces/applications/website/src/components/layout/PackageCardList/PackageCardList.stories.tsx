import { PACKAGE_MASTER } from "../../../constants/PACKAGE_MASTER/PACKAGE_MASTER.ts"
import { PROJECT_NAME } from "../../../constants/PROJECT_NAME/PROJECT_NAME.ts"
import { DummyForStorybook } from "../../../tests/DummyForStorybook/DummyForStorybook.tsx"
import { PackageCardList } from "./PackageCardList.tsx"

import type { Meta, StoryObj } from "@storybook/nextjs-vite"

const meta = {
  component: PackageCardList,

  args: {
    packages: [
      {
        descriptionNode: "{descriptionNode}",
        headingTag: "h2",
        innerLinkHref: `/packages/${PACKAGE_MASTER["oxfmt-config"].name}/`,
        packageLogoNode: <DummyForStorybook label="P1" />,
        packageName: PACKAGE_MASTER["oxfmt-config"].name,
        packageNameText: `${PROJECT_NAME}/${PACKAGE_MASTER["oxfmt-config"].name}`,
      },
      {
        descriptionNode: "{descriptionNode}",
        headingTag: "h2",
        innerLinkHref: `/packages/${PACKAGE_MASTER["oxlint-config"].name}/`,
        packageLogoNode: <DummyForStorybook label="P2" />,
        packageName: PACKAGE_MASTER["oxlint-config"].name,
        packageNameText: `${PROJECT_NAME}/${PACKAGE_MASTER["oxlint-config"].name}`,
      },
    ],
  },
} satisfies Meta<typeof PackageCardList>

export default meta

type Story = StoryObj<typeof meta>

export const SingleLane: Story = {
  args: {
    laneNumber: 1,
  },
}

export const DoubleLane: Story = {
  args: {
    laneNumber: 2,
  },
}
