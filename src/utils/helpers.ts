const parseDatePartsUTC = (date: Date | string) => {
  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return null

  const day = String(parsedDate.getUTCDate()).padStart(2, '0')
  const month = String(parsedDate.getUTCMonth() + 1).padStart(2, '0')
  const year = String(parsedDate.getUTCFullYear())

  return { day, month, year }
}

export const dateFormat = (date: Date | string) => {
  if (!date) return ''

  const parts = parseDatePartsUTC(date)
  if (!parts) return ''

  return `${parts.day}/${parts.month}/${parts.year}`
}

export const dateInput = (date: Date | string) => {
  if (!date) return ''

  const parts = parseDatePartsUTC(date)
  if (!parts) return ''

  return `${parts.year}-${parts.month}-${parts.day}`
}

export const handlebarsHelpers = {
  dateFormat,
  dateInput
}

