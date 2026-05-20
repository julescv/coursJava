// les tableau d'objets

const utilisateurs = [
    {id:1,prenom:"Alice",nom:"Martin"},
    {id:2,prenom:"Bob",nom:"Dupont"},
    {id:3,prenom:"Charlie",nom:"Durand"}
]

// afficher les noms des utilisateurs

for (const utilisateur of utilisateurs) {
    console.log(utilisateur.nom);
}

// recherser l'utilisateur avec id egal az 2
let IDrecherche = 2
let utilisateurTrouve = null;
for (const utilisateur of utilisateurs) {
    if (utilisateur.id === IDrecherche) {
        utilisateurTrouve = utilisateur;
        break;
    }
}
if (utilisateurTrouve !== null) {
    console.log(`l'utilisateur avec id ${IDrecherche} est : ${utilisateurTrouve.prenom} ${utilisateurTrouve.nom}`);
}else{
    console.log("utilisateur intouvable");
}