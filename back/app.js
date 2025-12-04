import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();

// gestion des requêtes cross-origin
app.use(cors());

// middleware qui parse le contenu du body de ma requête (req.body)
app.use(express.json());

// middleware qui log les requêtes
app.use(morgan());

// route de test
app.get('/test', (req,res)=>{
    console.log('route du rhum ok');
    res.send('vive le rhum');
});

//middleware qui gere les erreurs, capture tout type d'erreur et renvoi une response
app.use((err, req, res, next)=>{
    console.error(err);
    res.status(err.status || 500).json({
        error: err.message || 'erreur serveur'
    });
});

export default app;