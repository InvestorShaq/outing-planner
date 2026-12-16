export function filterByType(places, type) {
  return places.filter((place) => place.type === type)
}

export function nearestOfType(places, type) {
  return places
    .toSorted((a, b) => a.distanceKm - b.distanceKm)
    .find((place) => place.type === type)
}

export function placesWithin(places, maxKm) {
  return places.filter((place) => place.distanceKm < maxKm && place.type !== "station")
}