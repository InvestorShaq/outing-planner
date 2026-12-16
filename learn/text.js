export function planSentence(activities) {
  let word = "activities"
  if (activities.length === 1) {
    word = "activity"
  }
  return `Plan: ${activities.join(" → ")} (${activities.length} ${word})`
}
