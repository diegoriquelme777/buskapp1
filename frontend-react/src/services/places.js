export async function searchPlaces(text, lat, lon) {
  // 0.05 ≈ 5 km alrededor del usuario
  const delta = 0.05

  const viewbox = [
    lon - delta,
    lat - delta,
    lon + delta,
    lat + delta
  ].join(',')

  const url =
    `https://nominatim.openstreetmap.org/search` +
    `?format=json` +
    `&q=${encodeURIComponent(text)}` +
    `&countrycodes=cl` +
    `&viewbox=${viewbox}` +
    `&bounded=1` +
    `&limit=15`

  const res = await fetch(url, {
    headers: {
      'Accept-Language': 'es'
    }
  })

  return res.json()
}
