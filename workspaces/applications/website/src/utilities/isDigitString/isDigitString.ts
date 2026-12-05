const onlyNumberRegExp = /^\d+$/u

export const isDigitString = (value: string | undefined) => {
  if (value === undefined) {
    return false
  }
  return onlyNumberRegExp.test(value)
}
