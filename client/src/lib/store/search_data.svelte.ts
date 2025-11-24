class SearchData {
    bookDTOs = $state([]);
}

export const searchData = new SearchData();

class Query {
    query = $state("")
}
export const query = new Query();

// Cette ligne vide est nécessaire pour que TS reconnaisse le fichier comme module
export {};