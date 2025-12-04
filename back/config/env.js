// chargement des variables d'environnement
import dotenv from 'dotenv';
dotenv.config();

const require = [
    'PORT',
    'REQRES_API_KEY'
]

// boucle pour vérifier si les variables d'environnement sont présentes
for(const key of require){
    if(!process.env[key] === undefined){
        throw new Error(`${key} est absent, veuillez compléter le fichier .env`);
    }
}

// récupérer les information de mon fichier .env
export const env = {
    port: process.env.PORT ?? 4000,
    reqresApiKey: process.env.REQRES_API_KEY
};