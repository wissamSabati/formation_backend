import User from '../modeles/user.mod.js'
import bcrypt from 'bcrypt'
export const createUser = async(req , res)=>{
    try{
        const {name , email , country, salaire , password , confirmPassword} = req.body
        console.log(req.body);
        
        if(!name || !email || salaire===undefined || !password ||!confirmPassword){
            return res.status(400).json({error : "verifier les champs que vous avez sisaiez"})
        }
        if(typeof salaire !== 'number' ||salaire <0){
            return res.status(400).json({error : "salaire must be positive"})

        }

        if(password !==confirmPassword){
            return res.status(400).json({error:"password and confirm password must be the same"})
        }

        const hashedPassword = await bcrypt.hash(password ,10)
        const user = await User.create({
            name ,
            email,
            salaire,
            country:country,
            password :hashedPassword

        })
        return res.status(201).json({message: 'user created',users: user})
    }catch(error){
        console.log(error.message);
        
    return res.status(500).json({error: error.message})
    }
}

export const getUsers = async(req, res)=>{
   
    try{
         const {name} = req.query
         const page = Number(req.query.page) || 1
         const limit = Number(req.query.limit) || 10
        
         let filters = { }
         if (name){
             filters.name = { $regex:name, $options:'i'} //I POUR IGNONRER MAJUSCULE
         }
        const users = await User.find(filters) .select (name).skip((page - 1)*limit).limit(limit)
        const total = await User.countDocuments(filters)
        const pages = Math.ceil(total /limit)
        return res.status(200).json({totalUser:total ,totalPages: pages , page: page ,users:users})
    }catch(error)
    {
         return res.status(500).json({error: error.message})
    }
}

export const getById = async(req , res) =>{
    try{
        const {id}= req.params
        const user = await User.findById(id).select("-password -id") // select pour ce que on veut pas recupérer
        if(!id){
            return  res.status(400).json({error: 'id is required'})
        }
        if(!user){
            return res.status(404).json({error: 'user not found'})
        }
        return res.status(200).json({user})
    } catch(error){
          return res.status(500).json({error: error.message})
    }
}

export const deletedUser = async(req , res)=>{
  try{
   
     const {id}= req.params
      if(!id){
            return  res.status(400).json({error: 'id is required'})
        }
        const user = await User.findByIdAndDelete(id)
         if(!user){
            return res.status(404).json({error: 'user not found'})
        } return res.status(201).json({message : 'user deleted'})
}catch(error){
          return res.status(500).json({error: error.message})
    }
}

export const updateUser=async(req , res) =>{
try{
        const {id}= req.params
        const {name , email, country ,password , newPassword , confirmPassword} = req.body
      
        if(!id){
            return  res.status(400).json({error: 'id is required'})
        }
        const user = await User.findById(id)
        if(!user){
            return res.status(404).json({error: 'user not found'})
        }
        if(!password){
           return  res.status(400).json({error: 'pwd is required'})
        }
        const isMatch = await bcrypt.compare(password , user.password)
        if(!isMatch){
             return  res.status(400).json({error: 'old pwd is worng'})
        }
        if(name){
            user.name = name
        }
        if(email){
            user.email= email
        }
        if(country){
            user.country = country
        }
        if(newPassword){
            if(!confirmPassword || newPassword !== confirmPassword){
                 return  res.status(400).json({error: 'error in confirm pxd'})
            }
            const hashpassword = await bcrypt.hash(newPassword, 10)
            user.password = hashpassword
        }
        await user.save()
        const newUser = await User.findById(user._id).select('-password')

        return res.status(200).json({message : 'user updated' , user : newUser})
    }catch(error){
          return res.status(500).json({error: error.message})
    }
}

export const patchUser = async(req, res) =>{
try{
    const {id}= req.params
    if(!id){
            return  res.status(400).json({error: 'id is required'})
    }
    const user = await User.findById(id)
    if(!user){
            return res.status(404).json({error: 'user not found'})
    }
    const {salaire} = req.body;
    if(salaire === null || salaire === undefined){
        return res.status(400).json({message: 'Missing required fields'});
    }
    if (typeof salaire !== 'number' ||salaire < 0 ) {
        return res.status(400).json({message: 'Invalid salary value'});
    }  
    if(salaire){
        user.salaire= salaire
    }
    await user.save()
    const newUser = await User.findById(user._id).select('-password')
    return res.status(200).json({message : 'salaire updated' , user : newUser})

}catch(error){
     return res.status(500).json({error: error.message})
}
}