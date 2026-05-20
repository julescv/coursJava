// Sélectionner les éléments du DOM
const capital = document.querySelector("#capital");
const val_capital = document.querySelector("#val_capital");
const taux = document.querySelector("#taux");
const val_taux = document.querySelector("#val_taux");
const duree = document.querySelector("#duree");
const val_duree = document.querySelector("#val_duree");
const capitalFinal = document.querySelector("#capital-final");
const explanation = document.querySelector("#explanation");

// Fonction pour formater les nombres en euros
function formatEuro(value) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(value);
}

// Fonction pour mettre à jour l'affichage
function refresh() {
    const capitalValue = parseFloat(capital.value);
    const tauxValue = parseFloat(taux.value);
    const dureeValue = parseFloat(duree.value);

    // Calcul du capital final avec la formule: A = P x (1 + r)^t
    const capitalFinalValue = capitalValue * Math.pow(1 + tauxValue / 100, dureeValue);
    const interets = capitalFinalValue - capitalValue;

    // Mettre à jour les affichages des valeurs
    val_capital.textContent = formatEuro(capitalValue);
    val_taux.textContent = tauxValue + ' %';
    val_duree.textContent = dureeValue + ' ans';
    capitalFinal.textContent = formatEuro(capitalFinalValue);

    // Mettre à jour l'explication
    explanation.innerHTML = `Vous empruntez ${formatEuro(capitalValue)} sur ${dureeValue} ${dureeValue > 1 ? 'ans' : 'an'} à un taux annuel de ${tauxValue} %. Le capital final à rembourser sera de ${formatEuro(capitalFinalValue)}. Le coût des intérêts sera de ${formatEuro(interets)}.`;
}

// Ajouter les écouteurs d'événements
capital.addEventListener('input', refresh);
taux.addEventListener('input', refresh);
duree.addEventListener('input', refresh);

// Initialiser l'affichage au chargement
refresh();
