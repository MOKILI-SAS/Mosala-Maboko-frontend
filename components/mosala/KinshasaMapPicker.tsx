'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation, RotateCcw } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

export interface GeoPoint {
  latitude: number
  longitude: number
  accuracy?: number
  source: 'gps_pin' | 'manual'
}

interface KinshasaMapPickerProps {
  value: GeoPoint | null
  onChange?: (point: GeoPoint | null) => void
  readOnly?: boolean
  heightClass?: string
}

const KINSHASA_CENTER: [number, number] = [-4.3276, 15.3136]

export default function KinshasaMapPicker({
  value,
  onChange,
  readOnly = false,
  heightClass = 'h-60',
}: KinshasaMapPickerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<import('leaflet').Map | null>(null)
  const markerRef = useRef<import('leaflet').Marker | null>(null)
  const leafletRef = useRef<typeof import('leaflet') | null>(null)
  const [locating, setLocating] = useState(false)
  const [gpsError, setGpsError] = useState('')

  useEffect(() => {
    let active = true

    async function initMap() {
      if (!containerRef.current || mapRef.current) return
      const L = await import('leaflet')
      if (!active || !containerRef.current) return
      leafletRef.current = L

      const initialCenter: [number, number] = value
        ? [value.latitude, value.longitude]
        : KINSHASA_CENTER

      const map = L.map(containerRef.current, {
        center: initialCenter,
        zoom: value ? 15 : 12,
        zoomControl: true,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap',
        maxZoom: 19,
      }).addTo(map)

      const pinIcon = L.divIcon({
        className: 'mosala-map-pin',
        html: '<div style="width:28px;height:28px;border-radius:9999px;background:#f97316;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(15,31,74,0.35);"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })

      const placePin = (lat: number, lng: number, source: 'gps_pin' | 'manual' = 'gps_pin', accuracy?: number) => {
        if (!mapRef.current) return
        if (!markerRef.current) {
          markerRef.current = L.marker([lat, lng], {
            draggable: !readOnly,
            icon: pinIcon,
          }).addTo(mapRef.current)
          if (!readOnly) {
            markerRef.current.on('dragend', () => {
              const pos = markerRef.current?.getLatLng()
              if (pos && onChange) {
                onChange({
                  latitude: Number(pos.lat.toFixed(6)),
                  longitude: Number(pos.lng.toFixed(6)),
                  source: 'gps_pin',
                })
              }
            })
          }
        } else {
          markerRef.current.setLatLng([lat, lng])
        }
        onChange?.({
          latitude: Number(lat.toFixed(6)),
          longitude: Number(lng.toFixed(6)),
          accuracy,
          source,
        })
      }

      if (value) {
        markerRef.current = L.marker([value.latitude, value.longitude], {
          draggable: !readOnly,
          icon: pinIcon,
        }).addTo(map)
        if (!readOnly) {
          markerRef.current.on('dragend', () => {
            const pos = markerRef.current?.getLatLng()
            if (pos && onChange) {
              onChange({
                latitude: Number(pos.lat.toFixed(6)),
                longitude: Number(pos.lng.toFixed(6)),
                source: 'gps_pin',
              })
            }
          })
        }
      }

      if (!readOnly) {
        map.on('click', (e: import('leaflet').LeafletMouseEvent) => {
          placePin(e.latlng.lat, e.latlng.lng, 'gps_pin')
        })
      }

      mapRef.current = map
    }

    initMap()

    return () => {
      active = false
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
        markerRef.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readOnly])

  useEffect(() => {
    const map = mapRef.current
    const L = leafletRef.current
    if (!map || !L) return
    if (!value) {
      if (markerRef.current) {
        markerRef.current.remove()
        markerRef.current = null
      }
      return
    }
    const coords: [number, number] = [value.latitude, value.longitude]
    if (!markerRef.current) {
      const pinIcon = L.divIcon({
        className: 'mosala-map-pin',
        html: '<div style="width:28px;height:28px;border-radius:9999px;background:#f97316;border:3px solid #ffffff;box-shadow:0 4px 12px rgba(15,31,74,0.35);"></div>',
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      })
      markerRef.current = L.marker(coords, { draggable: !readOnly, icon: pinIcon }).addTo(map)
    } else {
      markerRef.current.setLatLng(coords)
    }
    map.setView(coords, Math.max(map.getZoom(), 15), { animate: true })
  }, [value, readOnly])

  const handleUseCurrentLocation = () => {
    setGpsError('')
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError("La géolocalisation n'est pas prise en charge par ce navigateur.")
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false)
        onChange?.({
          latitude: Number(pos.coords.latitude.toFixed(6)),
          longitude: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
          source: 'gps_pin',
        })
      },
      () => {
        setLocating(false)
        setGpsError('Position GPS refusée ou indisponible. Vous pouvez placer votre épingle directement sur la carte.')
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  return (
    <div className="space-y-2.5">
      {!readOnly && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locating}
            className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-4 py-2.5 border border-dashed border-[#1f3d87]/40 rounded-xl text-[#1f3d87] text-xs font-semibold hover:bg-[#1f3d87]/5 transition-colors disabled:opacity-60"
          >
            <Navigation size={15} />
            {locating ? 'Localisation en cours...' : 'Utiliser ma position GPS (facultatif)'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange?.(null)}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50"
            >
              <RotateCcw size={13} />
              Effacer le point
            </button>
          )}
        </div>
      )}

      {gpsError && <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{gpsError}</p>}

      <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
        <div ref={containerRef} className={`w-full ${heightClass} z-0`} />
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span className="inline-flex items-center gap-1">
          <MapPin size={13} className="text-[#f97316]" />
          {value
            ? `Épingle : ${value.latitude.toFixed(5)}, ${value.longitude.toFixed(5)}${value.accuracy ? ` (±${value.accuracy} m)` : ''}`
            : readOnly
              ? 'Aucune coordonnée GPS enregistrée'
              : 'Cliquez sur la carte ou déplacez le marqueur pour préciser le lieu'}
        </span>
        {value && (
          <a
            href={`https://www.openstreetmap.org/?mlat=${value.latitude}&mlon=${value.longitude}#map=16/${value.latitude}/${value.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1f3d87] font-semibold hover:underline"
          >
            Voir sur OSM
          </a>
        )}
      </div>
    </div>
  )
}
