import type { FC, SVGAttributes } from "react"

type Props = Pick<SVGAttributes<unknown>, "className" | "height" | "name" | "width">

const DEFAULT_HEIGHT = 16
const DEFAULT_WIDTH = 16

export const ChevronIcon: FC<Props> = (props) => {
  const { className, height = DEFAULT_HEIGHT, name, width = DEFAULT_WIDTH } = props

  return (
    <svg
      aria-hidden="true"
      className={className}
      height={height}
      name={name}
      viewBox="0 0 16 16"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 6l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}
