import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type:String,
        required:true, //name est obligatoire
        trim: true//supprimer les espaces avant et après le nom
    },
    email: {
        type:String,
        required:true ,//name est obligatoire
        trim: true,//supprimer les espaces avant et après le nom
        unique: true, //email doit être unique
    },
    salaire: {
        type:Number,
        required:true ,
    },
    country:{
        type:String
    },
    password:{
          type:String,
        required:true
    }
    // CreationDate{
    //     type:Date
    //     default:new Date()
    // }
},
{
    timestamps:true
},
)
const  User = mongoose.model("User" ,userSchema)
export default User 