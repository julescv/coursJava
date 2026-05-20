// tableau indexés a une dimension
const langages = ["PHP","SQL"]

// ajouter un element dans le tableau
langages.push("Python")
let taille = langages.length
console.log(taille);

// afficher les elements du tableau(for...of)
for (const langage of langages) {
    console.log(langage);
}
// copie partielle du tableau langages
const langagesCopie = langages //copie des adresses memoire
console.log(langages);
console.log(langagesCopie);
langagesCopie.push("JavaScript")
console.log(langages);
console.log(langagesCopie);