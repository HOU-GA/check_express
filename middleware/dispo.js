
//now instance de la classe Date
const now = new Date()

//jour : recuperer jour courant
const jour = now.getDay()

//heure : recuperer heur
const heure = now.getHours()

// le middleware qui verifier les heures et les jours
const dispo = (req, res, next) => {
    //console.log(now, jour, heure)
    if (jour>=1 && jour<=5 && heure>=9 && heure<17)

    {next()}
    else{
        res.render('erreur')
    }

}

module.exports = dispo