// Fonction de recherche par ID
const Search = (tableau, idRecherche) => {
  // Find: cherche le premier élément avec l'ID correspondant
  const resultat = tableau.find(element => element.id === idRecherche);
  return resultat;
};

// Version avec vérification
const SearchSafe = (tableau, idRecherche) => {
  if (!Array.isArray(tableau)) {
    console.error("Erreur: tableau invalide");
    return null;
  }
  
  const element = tableau.find(item => item.id === idRecherche);
  
  if (!element) {
    console.log("Aucun élément trouvé avec ID:", idRecherche);
  }
  
  return element;
};

// Export
export default Search;
export { Search, SearchSafe };