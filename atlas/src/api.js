export const API_URL = 'https://geo.api.gouv.fr';

// Forme « à plat » d'une commune, partagée par la liste et la page de détail.
export function toCommune(c) {
  return {
    code: c.code,
    nom: c.nom,
    population: c.population ?? 0,
    codeDepartement: c.departement.code,
    departement: c.departement.nom,
    region: c.region.nom,
  };
}
