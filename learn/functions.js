const places = [
    { name: "Practice Lake", type: "lake", hasFirePit: false },
    { name: "Pine Fire Pit", type: "firepit", hasFirePit: true },
    { name: "Hill Viewpoint", type: "viewpoint", hasFirePit: false },
    { name: "Beach", type: "beach", hasFirePit: false },
    { name: "Station", type: "station", hasFirePit: false },
]

const activities = ["hike", "swim", "campfire"]


function describePlace(place) {
    return `${place.name} is a ${place.type}`

}

console.log(describePlace(places[0]))
console.log(describePlace(places[3]))

function campfireMessage(place) {
    if (place.hasFirePit === true) {
        return `${place.name}: campfire allowed at the fire pit 🔥`

    } else {
        return `${place.name}: no campfire here`


    }
}

console.log(campfireMessage(places[1]))
console.log(campfireMessage(places[0]))

for (const place of places) {
    console.log(describePlace(place))
}

function filterByType(places, type) {
    const result = []


    for (const place of places) {
        if (place.type === type) {
            result.push(place)

        }
    }
    return result

}

const lakes = filterByType(places, "lake")
console.log(lakes)
console.log(`Found ${lakes.length} lake(s)`)

console.log(filterByType(places, "firepit"))
console.log(filterByType(places, "castle"))

function planSentence(activities) {
    return `Plan: ${activities.join(" → ")}
    (${activities.length} activities)`

}

console.log(planSentence(["hike", "swim", "campfire"]))
console.log(planSentence(["hike", "swim"]))
console.log(planSentence(["berries"]))

function placesWithFirePit(places) {
  const result = []
  for (const place of places) {
    if (place.hasFirePit === true) {
      result.push(place)
    }
  }
  return result
}

console.log(placesWithFirePit(places))

function countByType(places, type) {
  let count = 0
  for (const place of places) {
    if (place.type === type) {
      count = count + 1
    }
  }
  return count
}

console.log(countByType(places, "lake"))     // should print 1
console.log(countByType(places, "castle"))   // should print 0

function planSentence(activities) {
  let word = "activities"
  if (activities.length === 1) {
    word = "activity"
  }
  return `Plan: ${activities.join(" → ")} (${activities.length} ${word})`
}

console.log(planSentence(["hike", "swim", "campfire"]))  // (3 activities)
console.log(planSentence(["berries"]))                   // (1 activity)