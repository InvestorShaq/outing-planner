import {places} from "./places.js"

function isLake(place) {
    return place.type === "lake"

}

const isLake2 = (place) => place.type === "lake"

const lakes = places.filter((place) => place.type === "lake")
console.log(lakes)

const names = places.map((place) => place.name)
console.log(names)
const labels = places.map((place) => `${place.name} (${place.distanceKm} km)`)
console.log(labels)

const station = places.find((place) => place.type === "station")
console.log(station)

const byDistance = places.toSorted((a, b) => a.distanceKm - b. distanceKm)
console.log(byDistance.map((place) => place.name))

const top3FirePits = places
    .filter((place) => place.hasFirePit)
    .toSorted((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3)
    .map((place) => place.name)

console.log(top3FirePits)



const walkable = places
  .filter((place) => place.distanceKm < 3 && place.type !== "station")
  .map((place) => place.name)

console.log(walkable)

const nearestLake = places
  .toSorted((a, b) => a.distanceKm - b.distanceKm)
  .find((place) => place.type === "lake")

console.log(`Nearest lake: ${nearestLake.name} (${nearestLake.distanceKm} km)`)

// Challenge 3: total distance of all fire pits
const firePits = places.filter((place) => place.type === "firepit")

let total = 0
for (const place of firePits) {
  total = total + place.distanceKm
}

console.log(`Total fire pit distance: ${total.toFixed(1)} km`)

// Bonus: the same total with .reduce()
const total2 = firePits.reduce((sum, place) => sum + place.distanceKm, 0)

console.log(`Total with reduce: ${total2.toFixed(1)} km`)