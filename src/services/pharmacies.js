import { demoPharmacies } from '../data/pharmacie.js'
import { IS_DEMO } from '../config.js'

/**
 * Contrat de données d'une pharmacie de garde.
 * Correspond aux colonnes de la future table Supabase `pharmacies`.
 * @typedef {Object} Pharmacy
 * @property {string|number} id
 * @property {string} name
 * @property {string} address
 * @property {string} phoneDisplay
 * @property {string} phoneHref
 * @property {number} lat
 * @property {number} lng
 * @property {string} startDate  Date ISO (YYYY-MM-DD)
 * @property {string} endDate    Date ISO (YYYY-MM-DD)
 */

/**
 * Source de données unique des pharmacies de garde.
 * Point de branchement Supabase : ne remplacer QUE cette fonction.
 * @returns {Promise<Pharmacy[]>}
 */
export async function getGuardPharmacies() {
  if (IS_DEMO) return demoPharmacies

  // TODO Supabase — décommenter une fois @supabase/supabase-js installé
  // et la RLS configurée (jamais la clé service_role côté client).
  //
  // const { data, error } = await supabase
  //   .from('pharmacies')
  //   .select('id, name, address, phone_display, phone_href, lat, lng, start_date, end_date')
  //   .gte('end_date', new Date().toISOString().slice(0, 10))
  //   .order('start_date', { ascending: false })
  // if (error) throw error
  // return data.map((row) => ({
  //   id: row.id,
  //   name: row.name,
  //   address: row.address,
  //   phoneDisplay: row.phone_display,
  //   phoneHref: row.phone_href,
  //   lat: row.lat,
  //   lng: row.lng,
  //   startDate: row.start_date,
  //   endDate: row.end_date,
  // }))

  throw new Error('Source Supabase non configurée (IS_DEMO=false).')
}
