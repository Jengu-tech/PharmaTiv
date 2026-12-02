import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const TIVAOUANE = [14.9525, -16.8265]
const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

const pinIcon = (variant) =>
  L.divIcon({
    className: `map-pin map-pin--${variant}`,
    html: '<span></span>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  })

const pharmacyIcon = pinIcon('pharmacy')
const activePharmacyIcon = pinIcon('active')
const landmarkIcon = pinIcon('landmark')
const userIcon = pinIcon('user')

function MapReady({ onReady }) {
  const map = useMap()
  useEffect(() => {
    if (map) onReady(map)
  }, [map, onReady])
  return null
}

const MapCanvas = forwardRef(function MapCanvas(
  { pharmacies, landmarks, active, userPosition, onMarkerClick },
  ref,
) {
  const mapRef = useRef(null)

  const onMapReady = useCallback((map) => {
    mapRef.current = map
  }, [])

  const focus = useCallback((point, zoom = 15) => {
    const map = mapRef.current
    if (!map) return
    map.flyTo([point.lat, point.lng], zoom, { duration: 0.6 })
  }, [])

  useImperativeHandle(ref, () => ({ focus }), [focus])

  return (
    <MapContainer
      center={TIVAOUANE}
      zoom={14}
      scrollWheelZoom={false}
      className="map-canvas"
      style={{ width: '100%', height: '100%' }}
    >
      <MapReady onReady={onMapReady} />
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />

      {pharmacies.map((ph, i) => (
        <Marker
          key={ph.id}
          position={[ph.lat, ph.lng]}
          icon={i === active ? activePharmacyIcon : pharmacyIcon}
          eventHandlers={{
            click: () => {
              onMarkerClick(i)
              focus(ph, 15)
            },
          }}
        />
      ))}

      {landmarks.map((mark) => (
        <Marker
          key={mark.id}
          position={[mark.lat, mark.lng]}
          icon={landmarkIcon}
          eventHandlers={{ click: () => focus(mark, 15) }}
        />
      ))}

      {userPosition && (
        <Marker position={[userPosition.lat, userPosition.lng]} icon={userIcon} />
      )}
    </MapContainer>
  )
})

export default MapCanvas
