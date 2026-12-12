export const FC_WITH_CLASS_NAME_CODE = `import type { FcWithClassName } from "@ts-items/react-types"

type Props = {
  text: string
}

const Button: FcWithClassName<Props> = (props) => {
  const { className, text } = props

  return (
    <button className={className} type="button">{text}</button>
  )
}`
