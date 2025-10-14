import e from "express";
import { adoptionsService, petsService, usersService } from "../services/index.js"

const getAllAdoptions = async(req,res)=>{
    try{  
        const result = await adoptionsService.getAll();

        res.send({status:"success",payload:result})
    }
    catch(error){
        res.status(500).send({status:"error", error:error.message})
    }
}

const getAdoption = async(req,res)=>{
    try{  
        const adoptionId = req.params.aid;

        const adoption = await adoptionsService.getBy({_id:adoptionId})

        if(!adoption) return res.status(404).send({status:"error",error:"Adopcion no encontrada"})

        res.send({status:"success", payload:adoption})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar obtener la adopcion"})
    }
}

const createAdoption = async(req,res)=>{
    try{  
        const {uid, pid} = req.params;

        const user = await usersService.getUserById(uid);
        if(!user) return res.status(404).send({status:"error", error:"Usuario no encontrado"});

        const pet = await petsService.getBy({_id:pid});
        if(!pet) return res.status(404).send({status:"error",error:"Mascota no encontrada"});
        if(pet.adopted) return res.status(400).send({status:"error",error:"La mascota ya fue adoptada"});

        user.pets.push(pet._id);
        await usersService.update(user._id, {pets:user.pets})
        await petsService.update(pet._id, {adopted:true,owner:user._id})
        const response = await adoptionsService.create({owner:user._id,pet:pet._id})

        res.send({status:"success", message:"Mascota adoptada", payload:response})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar crear la adopcion"})
    }
}

export default {
    createAdoption,
    getAllAdoptions,
    getAdoption
}