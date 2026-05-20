//les chaines de caractères

let phrase = "Bonjour les bts SIO1";
console.log(phrase.toUpperCase());
console.log(phrase.length);
//recherecher si la chaine "les" est presente dans la phrase
if (phrase.includes("les")) {
    console.log("la chaine 'les' est presente dans la phrase");
}else{
    console.log("la chaine 'les' n'est pas presente dans la phrase");
}
//afficher la position de la chaine "les" dans la phrase
let position = phrase.indexOf("les");
if (position !== -1) {
    console.log(`${position}`);
}else{
    console.log("la chaine 'les' n'est pas presente dans la phrase");
}