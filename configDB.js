import mongoose from "mongoose";
const connectDB = async (uri)=>{
    try{
      await  mongoose.connect(uri)
   
     } catch (error) {
        console.error('Erreur de cnx', error.message);
        throw error;    //créer une erreur pour que le serveur puisse la gérer et éviter de continuer à fonctionner sans une connexion à la base de données
    }
}
export default connectDB;