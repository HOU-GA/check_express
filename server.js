//3. import package expressexpress : require
const express = require('express')

//2. instance de package express
const app = express();

//3. require du dotenv
require('dotenv').config()

//4. Middleware
    //Midd configuration de lutilisation ejs
app.set("view engine","ejs")
    //Mid pour les css et les images (les fichiers static)
app.use(express.static("public"))
    //Mid personnalisé pour la verification heures et jours
const dispo = require('./middleware/dispo')
app.use(dispo)
//5. Routes
app.get('/', (req,res)=>{
    res.render('home')
})

app.get('/services', (req,res)=>{
    res.render('services')
})

app.get('/contact', (req,res)=>{
    res.render('contact')
})

//6. definir le PORT
const PORT = process.env.PORT

//7. serveur
app.listen(PORT, (err) => {
    err? console.log('err'): console.log(`le serveur est a l'ecoute sur le PORT http://localhost:${PORT}`);
})