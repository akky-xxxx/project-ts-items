const onlyNumberRegExp = /^\d+$/u

export const isValidNumber = (value: string | undefined) => {
  if (value === undefined) {
    return false
  }
  return onlyNumberRegExp.test(value)
}
