
  
const salles = [
        {
            id: "petite",
            nom: "Petite salle",
            prixHoraire: 30,
            capaciteMax: 10
        },
        {
            id: "reunion",
            nom: "Salle de réunion",
            prixHoraire: 50,
            capaciteMax: 20
        },
        {
            id: "conference",
            nom: "Salle de conférence",
            prixHoraire: 90,
            capaciteMax: 80
        },
        {
            id: "informatique",
            nom: "Salle informatique",
            prixHoraire: 120,
            capaciteMax: 25
        }
    ];

    const typesReservation = [
        {
            id: "standard",
            nom: "Standard",
            coefficient: 0
        },
        {
            id: "soir",
            nom: "Soirée",
            coefficient: 0.20
        },
        {
            id: "weekend",
            nom: "Week-end",
            coefficient: 0.30
        }
    ];

    const optionsReservation = [
        {
            id: "videoprojecteur",
            nom: "Vidéoprojecteur",
            prix: 15,
            prixParPersonne: false
        },
        {
            id: "cafe",
            nom: "Café d’accueil",
            prix: 3,
            prixParPersonne: true
        },
        {
            id: "tableau",
            nom: "Tableau blanc",
            prix: 10,
            prixParPersonne: false
        },
        {
            id: "assistance",
            nom: "Assistance technique",
            prix: 25,
            prixParPersonne: false
        }
    ];
