import { useTranslations } from "next-intl"
import { Suspense } from "react"

import { ResponsiveDisclosure } from "../../../clientComponents/feature/ResponsiveDisclosure/ResponsiveDisclosure.tsx"
import { GITHUB_REPOSITORY_URL } from "../../../constants/GITHUB_REPOSITORY_URL/GITHUB_REPOSITORY_URL.ts"
import { FetchedPackageVersion } from "../../feature/FetchedPackageVersion/FetchedPackageVersion.tsx"
import { ExternalLink } from "../../ui/ExternalLink/ExternalLink.tsx"
import { Skeleton } from "../../ui/Skeleton/Skeleton.tsx"

import type { PackageName } from "../../../types/PackageName/PackageName.ts"
import type { ComponentProps, FC, ReactElement } from "react"

import styles from "./docsSidebar.module.css"

type Props = {
  docsNavigationUlElement: ReactElement
  npmHref: ComponentProps<typeof ExternalLink>["href"]
  packageName: PackageName
  packagesSelectorElement: ReactElement
}

export const DocsSidebar: FC<Props> = (props) => {
  const { docsNavigationUlElement, npmHref, packageName, packagesSelectorElement } = props
  const docsLayoutTranslate = useTranslations("docsLayout")

  return (
    <ResponsiveDisclosure collapsibleOn="small" label={docsLayoutTranslate("docsMenu")}>
      <div className={styles.root}>
        <div className={styles.packagesSelectorWrapper}>{packagesSelectorElement}</div>

        <div className={styles.version}>
          <span>
            <Suspense fallback={<Skeleton width="4em" />}>
              <FetchedPackageVersion packageName={packageName} />
            </Suspense>
          </span>
          <span>{docsLayoutTranslate("latest")}</span>
        </div>

        <nav aria-label={docsLayoutTranslate("docsNavigationLabel")}>{docsNavigationUlElement}</nav>

        <hr className={styles.hr} />

        <ul className={styles.ul}>
          <li>
            <ExternalLink href={GITHUB_REPOSITORY_URL}>GitHub</ExternalLink>
          </li>

          <li>
            <ExternalLink href={npmHref}>npm</ExternalLink>
          </li>
        </ul>
      </div>
    </ResponsiveDisclosure>
  )
}
