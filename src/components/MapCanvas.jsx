import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import defaultMarkerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import defaultMarkerIcon from 'leaflet/dist/images/marker-icon.png'
import defaultMarkerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'

const TIVAOUANE = [14.9525, -16.8265]
const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'

const pinIcon = (variant) =>
  L.divIcon({
    className: `map-pin map-pin--${variant}`,
    html: '<span aria-hidden="true"></span>',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  })

const pharmacyIcon = pinIcon('pharmacy')
const activePharmacyIcon = pinIcon('active')

const landmarkIcon = L.icon({
  iconUrl: defaultMarkerIcon,
  iconRetinaUrl: defaultMarkerIcon2x,
  shadowUrl: defaultMarkerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const userIcon = L.divIcon({
  className: 'user-pin',
  html: '',
  iconSize: [18, 18],
  iconAnchor: [9, 9],
  popupAnchor: [0, -10],
})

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
          zIndexOffset={i === active ? 1000 : 0}
          riseOnHover
          eventHandlers={{
            click: () => {
              onMarkerClick?.(i)
              focus(ph, 15)
            },
          }}
        >
          <Popup>{ph.name}</Popup>
        </Marker>
      ))}

      {landmarks.map((mark) => (
        <Marker
          key={mark.id}
          position={[mark.lat, mark.lng]}
          icon={landmarkIcon}
          riseOnHover
          eventHandlers={{ click: () => focus(mark, 15) }}
        >
          <Popup>{mark.name}</Popup>
        </Marker>
      ))}

      {userPosition && (
        <Marker position={[userPosition.lat, userPosition.lng]} icon={userIcon}>
          <Popup>Ma position</Popup>
        </Marker>
      )}
    </MapContainer>
  )
})

export default MapCanvas
