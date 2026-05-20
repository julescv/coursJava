// Les structures conditionnelles 
const age = 17

if (age >= 18) {
    console.log("vous êtes majeur");
}else if(age ===  17){
    console.log("vous êtes presque majeur");    
}else{
    console.log("vous êtes mineur");   
}

// ternaire
const statut = (age >= 18) ?"majeur" : "mineur"
console.log(`votre statut : ${statut}`);
