import { places } from "./places.js"
import { filterByType, nearestOfType, placesWithin } from "./placeTools.js"

const lakes = filterByType(places, "lake")
console.log(`Lakes: ${lakes.map((place) => place.name).join(", ")}`)

const nearestPit = nearestOfType(places, "firepit")
console.log(`Nearest fire pit: ${nearestPit.name} (${nearestPit.distanceKm} km)`)

import { planSentence } from "./text.js"
console.log(planSentence(["hike", "swim", "campfire"]))

const close = placesWithin(places, 3)
console.log(`Within 3 km: ${close.map((place) => place.name).join(", ")}`)