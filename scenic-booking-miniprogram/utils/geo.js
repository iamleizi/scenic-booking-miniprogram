function toRad(n) { return n * Math.PI / 180 }
function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a = Math.sin(dLat/2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng/2) ** 2
  return +(2 * R * Math.asin(Math.sqrt(a))).toFixed(1)
}
function sortByDistance(list, loc) {
  if (!loc) return list
  return list.map(item => ({ ...item, distance: distanceKm(loc.latitude, loc.longitude, item.lat, item.lng) + 'km' }))
    .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
}
module.exports = { distanceKm, sortByDistance }
