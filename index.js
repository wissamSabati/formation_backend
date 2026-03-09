// // import {hello ,  add } from './module1.js';
// // const path = require('path');
// // console.log(path.dirname('/foor/bar/baz/asdf/quux.html')); // /foor/bar/baz/asdf
// // console.log(path.join('images/uplouded', 'image.png')); // images/uplouded/image.png
// import {hello ,  add, sayhello} from './module1.js';
// console.log('Hello, World!');
// //y a des modules qui sont déjà installés dans nodejs, on les appelle des modules natifs, comme path, fs, http, etc.
// //on peut aussi installer des modules externes, comme express, mongoose, etc. pour cela on utilise npm (node package manager) ou yarn (alternative à npm).

// //  const {hello ,  add }= require('./module1');
// console.log(hello('Alice')); // Hello, Alice! dans console pcq elle returne seulement

// console.log (add(2, 3,() => {
//    console.log('Callback function called!');
// })); 


import express from 'express';
import connectDB from './configDB.js';
import userrouteTest from './routes/user.Test.routes.js';
import userRoute from './routes/user.routes.js'
import dotenv from 'dotenv'; //dotenv est un module qui permet de charger les variables d'environnement à partir d'un fichier .env, il est très utile pour stocker des informations sensibles comme les mots de passe, les clés d'API, etc.
dotenv.config(); //pour charger les variables d'environnement à partir du fichier .envn

////app est une instance de express, c'est un objet qui contient toutes les méthodes et propriétés de express.
const app = express(); 
app.use(express.json()); //pour pouvoir lire les données envoyées dans le corps de la requête en format JSON
app.use('/usersTest', userrouteTest); //on utilise le router pour gérer les routes qui commencent par /users, donc pour accéder à la route /users

app.use('/user',userRoute)

const port = 5000;
/////se connecter à la BDD et démarrer le serveur
const start =async()=>{
    try {
        await connectDB(process.env.MONGO_URI);
        console.log('Connected to the database successfully');
        app.listen(port, () => {
            console.log('Server is connected on port 5000');
        });
    } catch (error) {
        console.error('Err:', error.message);
    }
}
start();