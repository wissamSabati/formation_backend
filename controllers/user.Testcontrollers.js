let users = [];//tabelau des utilisateurs


export const getUsers = (req, res) => {     //fonction pour récupérer les utilisateurs
    try{
            const {name} = req.query; //récupérer le nom dans requete
    if (name) {
        const filteredUsers = users.filter((utilis) => utilis.name.toLowerCase().includes(name.toLowerCase()));
        return res.status(200).json({message: 'success', users: filteredUsers});
    }
    return res.status(200).json({message: 'success',users: users});
}catch(error){
    console.error('Error fetching users:', error);
    return res.status(500).json({message: 'Internal server error', error: error.message});
}
}

export const addUser = (req, res) => {
    const {name ,country ,email , salaire}= req.body;
     console.log('req.body:', req.body);
    if (!name || !country || !email || salaire ===null || salaire === undefined) {
        return res.status(400).json({message: 'Missing required fields'});

    } 
    if (typeof salaire !== 'number') {
        return res.status(400).json({message: 'Invalid data type'});
    }
   
    const newUser = {
        id: users.length + 1,
        name: name,
        country: country,
        email: email,
        salaire: salaire
    };
    users.push(newUser);
    res.status(200).json({message: 'user added successfully', users : newUser}); 
}

export const deleteUser = (req, res) => {
    const id = parseInt(req.params.id);
   const index=  users.findIndex((user) => user.id === id);
    if (index === -1) {
        return res.status(404).json({message: 'User not found'});
    }
    users.splice(index, 1);//supprimer un seul élément dans l'index trouvé
    res.status(200).json({message: 'User deleted successfully'});
}

export const putUser = (req, res) => {
    const id = parseInt(req.params.id);
    const {name , email , country} = req.body;
    let  user = users.find((user) => user.id === id);
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    if (name){
        user.name = name;   
    }
    if (email){
        user.email = email;
    }
    if (country){
        user.country = country;
    }
    return res.status(201).json({message: 'User updated successfully', user: user});
}

export const patchUser = (req, res) => {
    const {salaire} = req.body; 
    if(salaire === null || salaire === undefined){
        return res.status(400).json({message: 'Missing required fields'});
    }
    if (typeof salaire !== 'number' ||salaire < 0 ) {
        return res.status(400).json({message: 'Invalid salary value'});
    }   
    const id = parseInt(req.params.id);
    let  user = users.find((user) => user.id === id);
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    user.salaire = salaire;
    return res.status(201).json({message: 'User salary updated successfully', user: user});
}