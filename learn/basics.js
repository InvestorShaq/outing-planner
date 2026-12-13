const city = "Vilnius"
const maxActivities = 3
let trainIsLate = false

console.log(city)
console.log(maxActivities + 1)
console.log(typeof city, typeof maxActivities, typeof trainIsLate)

const minutes = 35
console.log(`The train from ${city} takes ${minutes} minutes.`)

const place = {
    name: "Practice Lake",
    type: "lake",
    lat: 54.65,
    lon: 24.93,
    hasFirePit: false,
}

console.log(place.name)
console.log(`${place.name} is a ${place.type}`)

const activities = ["hike", "swim", "campfire"]

console.log(activities[0])        // first item, because counting starts at 0
console.log(activities.length)    // how many items there are

// PRACTICE DATA: made-up places, not checked information
const places = [
  { name: "Practice Lake", type: "lake", hasFirePit: false },
  { name: "Pine Fire Pit", type: "firepit", hasFirePit: true },
  { name: "Hill Viewpoint", type: "viewpoint", hasFirePit: false },
  { name: "Beach", type: "beach", hasFirePit: false },
  { name: "Station", type: "station", hasFirePit: false },
]

console.log(places.length)
console.log(places[places.length - 1].name)

console.log(`Plan: ${activities[0]} → ${activities[1]} → ${activities[2]} (${activities.length} activities)`)