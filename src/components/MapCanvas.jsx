import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { APIProvider, AdvancedMarker, Map, Pin, useMap } from '@vis.gl/react-google-maps'

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY

const TIVAOUANE = { lat: 14.9525, lng: -16.8265 }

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
    map.panTo({ lat: point.lat, lng: point.lng })
    map.setZoom(zoom)
  }, [])

  useImperativeHandle(ref, () => ({ focus }), [focus])

  if (!MAPS_API_KEY) {
    return (
      <div className="map-placeholder">
        <strong>Carte indisponible</strong>
        <span>Ajoutez VITE_GOOGLE_MAPS_API_KEY dans .env pour activer la carte.</span>
      </div>
    )
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} language="fr" region="SN">
      <Map
        defaultCenter={TIVAOUANE}
        defaultZoom={14}
        gestureHandling="cooperative"
        mapId="DEMO_MAP_ID"
        className="map-canvas"
        style={{ width: '100%', height: '100%' }}
      >
        <MapReady onReady={onMapReady} />
        {pharmacies.map((ph, i) => (
          <AdvancedMarker
            key={ph.id}
            position={{ lat: ph.lat, lng: ph.lng }}
            onClick={() => {
              onMarkerClick(i)
              focus(ph, 15)
            }}
          >
            <Pin background={i === active ? '#005238' : '#0f7b5f'} glyphColor="#fff" borderColor="#fff" />
          </AdvancedMarker>
        ))}
        {landmarks.map((mark) => (
          <AdvancedMarker
            key={mark.id}
            position={{ lat: mark.lat, lng: mark.lng }}
            onClick={() => focus(mark, 15)}
          >
            <Pin background="#f5a524" glyphColor="#0b3b31" borderColor="#fff" />
          </AdvancedMarker>
        ))}
        {userPosition && (
          <AdvancedMarker
            position={userPosition}
            anchorLeft="50%"
            anchorTop="50%"
            className="user-marker"
          >
            <span className="user-pin" />
          </AdvancedMarker>
        )}
      </Map>
    </APIProvider>
  )
})

export default MapCanvas
