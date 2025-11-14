// --- Résultats de recherche ---
export type GoogleBooksSearchResponse = {
  kind: "books#volumes"; // Identifie une réponse de type "liste de volumes"
  totalItems: number; // Nombre total de livres trouvés par Google
  items?: GoogleBooksVolume[]; // Tableau des livres retournés (10 max par page)
};

// --- Volume principal renvoyé par l'API Google Books ---
export type GoogleBooksVolume = {
  kind: string; // Type de ressource, ex: "books#volume"
  id: string; // Identifiant unique du livre dans Google Books
  etag: string; // Hash utilisé pour la validation de cache
  selfLink: string; // URL de l’API pour ce volume
  volumeInfo: GoogleBooksVolumeInfo; // Informations principales du livre
  saleInfo?: GoogleBooksSaleInfo; // Informations commerciales (prix, disponibilité)
  accessInfo?: GoogleBooksAccessInfo; // Droits d’accès (lecture en ligne, PDF, EPUB)
  // searchInfo?: ...      // Présent uniquement sur certaines recherches
};

// --- Informations principales du livre ---
export type GoogleBooksVolumeInfo = {
  title: string; // Titre du livre
  subtitle?: string; // Sous-titre
  authors?: string[]; // Liste des auteurs
  publisher?: string; // Maison d’édition
  publishedDate?: string; // Date de publication ("2005", "2005-11", "2005-11-15")
  description?: string; // Résumé ou quatrième de couverture
  industryIdentifiers?: GoogleBooksIndustryIdentifier[]; // ISBN & autres identifiants
  pageCount?: number; // Nombre total de pages
  dimensions?: GoogleBooksDimensions; // Dimensions physiques de l’édition
  printType?: string; // Type d'impression : "BOOK" ou "MAGAZINE"
  mainCategory?: string; // Catégorie principale
  categories?: string[]; // Toutes les catégories
  averageRating?: number; // Note moyenne des utilisateurs
  ratingsCount?: number; // Nombre total de votes
  contentVersion?: string; // Version interne du contenu
  imageLinks?: GoogleBooksImageLinks; // Images de couverture (plusieurs tailles)
  language?: string; // Code langue ISO (ex : "en", "fr")
  infoLink?: string; // Fiche publique Google Books
  canonicalVolumeLink?: string; // Lien “officiel” du livre
};

// --- Identifiants (ISBN_10, ISBN_13, etc.) ---
export type GoogleBooksIndustryIdentifier = {
  type: string; // Type d’identifiant (ISBN_10, ISBN_13…)
  identifier: string; // Valeur de l’identifiant
};

// --- Dimensions physiques ---
export type GoogleBooksDimensions = {
  height?: string; // Hauteur du livre (avec unité)
  width?: string; // Largeur du livre
  thickness?: string; // Épaisseur du livre
};

// --- Liens vers les images de couverture ---
export type GoogleBooksImageLinks = {
  smallThumbnail?: string; // Très petite vignette (souvent floue)
  thumbnail?: string; // Vignette standard (zoom 1)
  small?: string; // Taille réduite
  medium?: string; // Taille intermédiaire
  large?: string; // Grande image
  extraLarge?: string; // Très grande image
};

// --- Informations de vente ---
export type GoogleBooksSaleInfo = {
  country: string; // Pays pour lequel ces infos sont valables
  saleability: string; // Statut commercial ("FOR_SALE", "FREE", "NOT_FOR_SALE")
  isEbook: boolean; // Indique si le format eBook est disponible
  listPrice?: GoogleBooksPrice; // Prix catalogue
  retailPrice?: GoogleBooksPrice; // Prix de vente réel
  buyLink?: string; // Lien pour acheter le livre (Google Play Books)
};

// --- Format prix ---
export type GoogleBooksPrice = {
  amount: number; // Montant du prix
  currencyCode: string; // Code ISO de la devise (USD, EUR…)
};

// --- Informations d’accès / lecture ---
export type GoogleBooksAccessInfo = {
  country: string; // Pays dans lequel ces règles s'appliquent
  viewability: string; // Niveau de consultation possible ("PARTIAL", "NONE", "ALL_PAGES")
  embeddable: boolean; // Peut être embarqué dans un iframe
  publicDomain: boolean; // Si le livre est libre de droits
  textToSpeechPermission: string; // Autorisation text-to-speech
  epub?: {
    isAvailable: boolean; // Format EPUB disponible
    acsTokenLink?: string; // Lien d’obtention du jeton ACS (DRM Adobe)
  };
  pdf?: {
    isAvailable: boolean; // Format PDF disponible
    acsTokenLink?: string; // Lien d’obtention d’un PDF protégé
  };
  accessViewStatus: string; // Statut d'accès ("SAMPLE", "FULL_PUBLIC_DOMAIN", etc.)
};
