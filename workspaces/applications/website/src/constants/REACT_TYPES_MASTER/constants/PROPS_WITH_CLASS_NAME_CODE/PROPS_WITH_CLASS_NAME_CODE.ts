export const PROPS_WITH_CLASS_NAME_CODE = `import type { PropsWithClassName } from "@ts-items/react-types"
import type { FC } from "react"

type Props = PropsWithClassName<{
  text: string
}>

const Button: FC<Props> = (props) => {
  const { className, text } = props

  return (
    <button className={className} type="button">
      {text}
    </button>
  )
}`
