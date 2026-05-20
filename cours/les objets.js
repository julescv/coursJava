//les objets littéraux

//declaration d'un objet qui se nomme etudiant
const etudiant = {
    nom: "Martin",
    prenom: "Alice",
    moyenne: 14.5
};

console.log(etudiant.prenom)

console.log(etudiant["nom"])
//affuxher laa boucle
for (const propriete in etudiant) {
    console.log(`${propriete} : ${etudiant[propriete]}`);
}
console.log(`je suis ${etudiant.prenom}  ${etudiant.nom} et j'ai ${etudiant.moyenne} de moyenne`);
