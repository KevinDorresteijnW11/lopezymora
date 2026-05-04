/**
 * Mapping van Conocimiento-onderwerp → beschikbare artikel-tile-beelden.
 * Wordt door het toekomstige CMS gebruikt om bij elk artikel automatisch een
 * passend tile-beeld te suggereren.
 *
 * De beelden staan in /public/assets/architectuur/ als zowel .jpg als .webp
 * (16:9, ~1600×900). Gebruik <HeroImage> of <picture> om beide formaten te serveren.
 *
 * AANDACHTSPUNT (Beeldbriefing v2):
 *   art-12-rgpd.jpg toont een wassegel met een AI-gegenereerd onbestaand wapenschild.
 *   Voor een advocatenkantoor dat zelf geen heraldisch wapen voert is dit risicovol.
 *   → Bij voorkeur niet als hoofdtegel voor RGPD-artikelen gebruiken.
 *   → art-11-rgpd (slot+sleutel) is veiliger als primair beeld.
 */

export interface ArticleTileImage {
  id: string;
  alt: string;
  /** Of dit beeld geschikt is als HOOFDtegel voor het onderwerp (review-flag) */
  primary: boolean;
  /** Optionele opmerking voor redactie/CMS */
  note?: string;
}

export const ARTICLE_TILES_BY_THEME: Record<string, ArticleTileImage[]> = {
  fiscaal: [
    { id: 'art-01-fiscaal', alt: 'Stapel fiscale documenten op een houten bureau', primary: true },
    { id: 'art-02-fiscaal', alt: 'Archiefdoos met financiële dossiers', primary: true },
  ],
  juridisch: [
    { id: 'art-03-juridisch', alt: 'Fragment van een juridische bibliotheek met wetboeken', primary: true },
    { id: 'art-04-juridisch', alt: 'Vulpen op gelinieerd papier', primary: true },
  ],
  vastgoed: [
    { id: 'art-05-vastgoed', alt: 'Sleutelbos op marmer-tafelblad', primary: true },
    { id: 'art-06-vastgoed', alt: 'Detail van een houten voordeur met ornamentele klopper', primary: true },
  ],
  arbeidsrecht: [
    { id: 'art-07-arbeidsrecht', alt: 'Werkplek-detail met document en bril', primary: true },
    { id: 'art-08-arbeidsrecht', alt: 'Houten archiefkast met genummerde laden', primary: true },
  ],
  subsidies: [
    { id: 'art-09-subsidies', alt: 'Klassieke rekenmachine op rekenblad', primary: true },
    { id: 'art-10-subsidies', alt: 'Detail van een Europese vlag-textuur, subtiel', primary: true },
  ],
  rgpd: [
    {
      id: 'art-11-rgpd',
      alt: 'Slot met messing sleutel op een houten oppervlak',
      primary: true,
      note: 'Veilige primaire keuze voor RGPD-content.',
    },
    {
      id: 'art-12-rgpd',
      alt: 'Wassegel met heraldisch wapen',
      primary: false,
      note: 'TODO-OPDRACHTGEVER: bevat AI-gegenereerd onbestaand wapenschild — niet als hoofdtegel gebruiken zonder review (Beeldbriefing v2).',
    },
  ],
};

/**
 * Helper: krijg het primaire tile-beeld voor een thema.
 * Gebruikt de eerste primary=true entry, of valt terug op de eerste beschikbare.
 */
export function getPrimaryTileForTheme(theme: keyof typeof ARTICLE_TILES_BY_THEME): ArticleTileImage | undefined {
  const tiles = ARTICLE_TILES_BY_THEME[theme];
  if (!tiles || tiles.length === 0) return undefined;
  return tiles.find((t) => t.primary) || tiles[0];
}
