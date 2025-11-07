export type OLSearchResponse = {
  numFound?: number;
  start?: number;
  numFoundExact?: boolean;
  docs: OLDoc[];
};

export type OLDoc = {
  author_key?: string[];
  author_name?: string[];
  cover_edition_key?: string;
  cover_i?: number;
  ebook_access: "no_ebook" | "borrowable" | "public" | "restricted";
  edition_count: number;
  first_publish_year?: number;
  has_fulltext: boolean;
  ia?: string[];
  ia_collection_s?: string;
  key: string; // e.g. "/works/OL886244W"
  language?: string[];
  lending_edition_s?: string;
  lending_identifier_s?: string;
  public_scan_b: boolean;
  title: string;
};

export type OLBook = {
  publishers?: string[];
  identifiers?: {
    goodreads?: string[];
    librarything?: string[];
    [key: string]: string[] | undefined;
  };
  key?: string;
  authors: { key?: string }[];
  publish_places?: string[];
  contributions?: string[];
  pagination?: string;
  source_records?: string[];
  title: string;
  work_titles?: string[];
  number_of_pages: number;
  languages?: { key?: string }[];
  isbn_10: string[];
  publish_date: string;
  publish_country?: string;
  by_statement?: string;
  oclc_numbers?: string[];
  works: { key?: string }[];
  type?: { key?: string };
  covers: number[];
  ocaid?: string;
  local_id?: string[];
  latest_revision?: number;
  revision?: number;
  created?: { type?: string; value?: string };
  last_modified?: { type?: string; value?: string };
  // En option pour supporter des champs additionnels inconnus
  [key: string]: unknown;
};

export type OLWork = {
  title: string;
  key?: string;
  authors: { author: { key: string }; type?: { key: string } }[];
  type?: { key: string };
  // Certaines réponses OL renvoient un string ou un objet { type, value }
  description: string | { type?: string; value?: string };
  covers?: number[];
  subject_places?: string[];
  subjects?: string[];
  subject_people?: string[];
  subject_times?: string[];
  location?: string;
  latest_revision?: number;
  revision?: number;
  created?: { type?: string; value?: string };
  last_modified?: { type?: string; value?: string };
};

export type OLAuthor = {
  name?: string;
  bio?: string | { type?: string; value?: string };
  personal_name?: string;
  type?: { key?: string };
  source_records?: string[];
  alternate_names?: string[];
  remote_ids?: {
    viaf?: string;
    wikidata?: string;
    isni?: string;
    amazon?: string;
    goodreads?: string;
    bookbrainz?: string;
    musicbrainz?: string;
    imdb?: string;
    lc_naf?: string;
    librarything?: string;
    opac_sbn?: string;
    [key: string]: string | undefined;
  };
  death_date?: string;
  birth_date?: string;
  photos?: number[];
  links?: { title?: string; url?: string; type?: { key?: string } }[];
  key?: string;
  latest_revision?: number;
  revision?: number;
  created?: { type?: string; value?: string };
  last_modified?: { type?: string; value?: string };
  // Permet d'accepter d'autres propriétés imprévues
  [key: string]: unknown;
};
