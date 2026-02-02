// Exercice 1: Trouver le mot le plus long
const findLongestWord = (words) => {
  // Map: créer tableau avec chaque mot et sa longueur
  const wordsWithLength = words.map(mot => ({
    mot: mot,
    longueur: mot.length
  }));
  
  // Reduce: trouver le mot avec la plus grande longueur
  const longest = wordsWithLength.reduce((max, current) => 
    current.longueur > max.longueur ? current : max
  , { mot: '', longueur: 0 });
  
  return {
    mot: longest.mot,
    longueur: longest.longueur
  };
};

// Exercice 2: Compter les occurrences
const countOccurrences = (arrays) => {
  // Flat: aplatir le tableau de tableaux
  const flatArray = arrays.flat();
  
  // Reduce: compter chaque élément
  return flatArray.reduce((count, item) => {
    count[item] = (count[item] || 0) + 1;
    return count;
  }, {});
};

// Exercice 3: Calcul des notes avec bonus
const calculerTotalNotes = (eleves) => {
  // Map: ajouter 15 points si note < 50
  const avecBonus = eleves.map(eleve => ({
    ...eleve,
    note: eleve.note < 50 ? eleve.note + 15 : eleve.note
  }));
  
  // Filter: garder seulement notes > 50
  const elevesSup50 = avecBonus.filter(eleve => eleve.note > 50);
  
  // Reduce: faire la somme
  return elevesSup50.reduce((total, eleve) => total + eleve.note, 0);
};




// Exercice 4: Tableau avec IDs
let dernierId = 0; // Variable globale pour ID

// Créer tableau Tab initial
let Tab = [
  { nom: "Laptop", prix: 1200 },
  { nom: "Souris", prix: 25 },
  { nom: "Clavier", prix: 80 }
];

// Ajouter ID à chaque objet
Tab = Tab.map(objet => {
  dernierId++;
  return { id: dernierId, ...objet };
});

// Ajouter nouveaux éléments
Tab.push({ id: ++dernierId, nom: "Écran", prix: 300 });
Tab.unshift({ id: ++dernierId, nom: "Casque", prix: 150 });

// Fonction de recherche (version simple)
const searchById = (tableau, id) => {
  return tableau.find(item => item.id === id);
};

// Tests
console.log("=== TP REACT ES6 ===");

// Test 1
const mots = ["bonjour", "développement", "React"];
console.log("Ex1 - Mot le plus long:", findLongestWord(mots));

// Test 2
const arrays = [['a', 'b'], ['b', 'c'], ['a', 'c']];
console.log("Ex2 - Occurrences:", countOccurrences(arrays));

// Test 3
const eleves = [
  { nom: "Ali", note: 45 },
  { nom: "Sam", note: 60 },
  { nom: "Leo", note: 30 }
];
console.log("Ex3 - Total notes >50:", calculerTotalNotes(eleves));

// Test 4
console.log("Ex4 - Tableau Tab:", Tab);
console.log("Recherche ID 2:", searchById(Tab, 2));