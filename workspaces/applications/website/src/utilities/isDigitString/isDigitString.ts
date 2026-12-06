const onlyNumberRegExp = /^\d+$/u
const onlyZeroRegExp = /^0+$/u

export const isDigitString = (value: string | undefined): boolean => {
  if (value === undefined) {
    return false
  }
  return onlyNumberRegExp.test(value) && !onlyZeroRegExp.test(value)
}
