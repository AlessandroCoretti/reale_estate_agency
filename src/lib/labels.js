export const dealTypeLabels = {
  sale: 'Vendita',
  rent: 'Affitto',
}

export const statusLabels = {
  available: 'Disponibile',
  negotiating: 'In trattativa',
  sold: 'Venduto',
  rented: 'Affittato',
}

export const propertyTypeLabels = {
  apartment: 'Appartamento',
  penthouse: 'Attico',
  villa: 'Villa',
  house: 'Casa indipendente',
  office: 'Ufficio',
  commercial: 'Locale commerciale',
  land: 'Terreno',
  garage: 'Box/Garage',
}

export const featureLabels = {
  balcony: 'Balcone',
  terrace: 'Terrazzo',
  garden: 'Giardino',
  parking: 'Garage/Posto auto',
  elevator: 'Ascensore',
  ac: 'Aria condizionata',
  independent_heating: 'Riscaldamento autonomo',
  furnished: 'Arredato',
  pool: 'Piscina',
  cellar: 'Cantina',
}

export function formatPrice(price) {
  if (price == null) return 'Prezzo su richiesta'
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}
