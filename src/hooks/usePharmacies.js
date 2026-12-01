import { useEffect, useState } from 'react'
import { demoPharmacies } from '../data/pharmacie.js'
import { getGuardPharmacies } from '../services/pharmacies.js'

/**
 * Charge les pharmacies de garde via la couche de service.
 * Initialise sur les données de démonstration pour éviter un écran vide,
 * puis remplace dès que la source réelle répond.
 */
export function usePharmacies() {
  const [pharmacies, setPharmacies] = useState(demoPharmacies)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    getGuardPharmacies()
      .then((data) => {
        if (!alive) return
        if (Array.isArray(data) && data.length > 0) setPharmacies(data)
      })
      .catch((err) => {
        if (alive) setError(err)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  return { pharmacies, loading, error }
}
