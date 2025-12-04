import app from './app.js'; // importation de l'application
import { env } from './config/env.js'; // importation de l'environnement

// fonction qui lance le serveur
async function start() {
    // lancement du serveur
    app.listen(env.port, ()=>{
        console.log(`serveur lancé sur le port ${env.port}`);
    })
}

start();