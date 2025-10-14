import { usersService } from "../services/index.js"

const getAllUsers = async(req,res)=>{
    try{
        const users = await usersService.getAll();

        res.send({status:"success", payload:users})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar obtener los usuarios"})
    }
}

const createUser = async(req,res)=>{
    try{
        const userData = req.body;
        if(!userData.first_name || !userData.last_name || !userData.email || !userData.password) return res.status(400).send({status:"error", error:"Faltan campos obligatorios"});
        
        const newUser = await usersService.create(userData);

        res.status(201).send({status:"success", payload:newUser});
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar crear el usuario"});
    }
}

const getUser = async(req,res)=> {
    try{
        const userId = req.params.uid;

        const user = await usersService.getUserById(userId);
        if(!user) return res.status(404).send({status:"error", error:"Usuario no encontrado"})

        res.send({status:"success", payload:user})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar obtener el usuario"})
    }
}

const updateUser = async(req,res)=>{
    try{
        const updateBody = req.body;
        const userId = req.params.uid;

        const user = await usersService.getUserById(userId);
        if(!user) return res.status(404).send({status:"error", error:"Usuario no encontrado"})

        const result = await usersService.update(userId, updateBody);

        res.send({status:"success",message:"Usuario actualizado", payload:result})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar actualizar el usuario"})
    }
}

const deleteUser = async(req,res) =>{
    try{
        const userId = req.params.uid;

        const result = await usersService.getUserById(userId);
        if(!result) return res.status(404).send({status:"error", error:"Usuario no encontrado"})
        
        await usersService.delete(userId);
        res.send({status:"success", message:"Usuario eliminado"})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar eliminar el usuario"})
    }
}

export default {
    deleteUser,
    getAllUsers,
    getUser,
    updateUser,
    createUser
}