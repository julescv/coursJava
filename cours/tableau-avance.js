//gestion "moderne" des tableaux (ECMASCript 2015)

const etudiants = [
    {nom:"Alice", note:14.5},
    {nom:"Bob", note:12.0},
    {nom:"Charlie", note:2}
]


//afficher les noms des etudiants
//approche procedurale
for (const etudiant of etudiants) {
    console.log(etudiant.nom);
}

//approche fonctionnelle
etudiants.forEach(etudiant => console.log(etudiant.nom));
//la fonction fleche va etre appeler a chaque element du tableau etudiant 
//chaque element etant contenu dans la variable etudiant

//creer un nouveau tableau qui contient les etudiants ayan une note superieur ou egale a 10
//aproche procedurale
const etudiantsAdmis = []
for (const etudiant of etudiants) {
    if (etudiant.note >= 10) {
        etudiantsAdmis.push(etudiant);
    }
}
console.log(etudiantsAdmis);
//approche fonctionnelle
const etudiantsAdmis2 = etudiants.filter(etudiant => etudiant.note >= 10);
console.log(etudiantsAdmis2);

// mapping de tableau
// transformer chaque element du tableau et creer un nouveau tableau contenant les emement transformé
//approche procedurale
const nomsEtudiants = []
for (const etudiant of etudiants) {
    nomsEtudiants.push(etudiant.nom);
}
console.log(nomsEtudiants);
//approche fonctionnelle
const nomsEtudiants2 = etudiants.map(etudiant => etudiant.nom);
console.log(nomsEtudiants2);

const etudiantsAmisNoms = []
for (const etudiant of etudiants) {
    if (etudiant.note >= 10) {
        etudiantsAmisNoms.push(etudiant.nom);
    }
}
console.log(etudiantsAmisNoms);

etudiants
    .filter(etudiant => etudiant.note >= 10)
    .map(etudiant => etudiant.nom)
    .forEach(nomsEtudiant => console.log(etudiantsAmisNoms2));

console.log(etudiantsAmisNoms2);


const users = [
    {id:1,prenom:"Alice",nom:"Martin"},
    {id:2,prenom:"Bob",nom:"Dupont"},
    {id:3,prenom:"Charlie",nom:"Durand"}
]
//rechercher l'utilisateur id = 2
//sil exist affiche son nom prenom
//sinon affiche utilisateur intouvable
const user = users.find(user => user.id === 2);
if (userTrouve) {
    console.log(user.prenom, user.nom);
}  else {
    console.log("utilisateur intouvable");
}