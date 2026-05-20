//les fonctions classic

function direBonjour() {
    console.log("Bonjour");
}
//appel de la fonction
direBonjour();

//fonction avec parametre
function saluer(prenom) {
    console.log(`Bonjour ${prenom}`);
}
//fonction avec parametre et valeur de retour
function addition(a,b) {
    const resulta = a + b;
    return resulta;
}
let a = addition(5,3)   
console.log(a);

// fonction anonyme
const multiplier = function(x,y){
    return x * y;
}
console.log(multiplier(4,6));
//fonction fléchée
const soustraction = (x,y) => {
    return x - y;
}
console.log(soustraction(10,4));
const soustraction2 = (x,y) => x - y;
console.log(soustraction2(10,4));