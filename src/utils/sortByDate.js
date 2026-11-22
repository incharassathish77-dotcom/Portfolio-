// Newest first. Items without a known date keep their original order and go AFTER the dated ones
// (their position is never guessed). Dates are ISO strings: 'YYYY-MM-DD'.
export function newestFirst(list, getIso) {
  const dated = []
  const undated = []
  list.forEach((x) => (getIso(x) ? dated : undated).push(x))
  dated.sort((a, b) => getIso(b).localeCompare(getIso(a)))
  return [...dated, ...undated]
}
