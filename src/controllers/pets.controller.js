import { petsService } from "../services/index.js"
import { PetDTO } from "../dto/PetDTO.js";
import __dirname from "../utils/index.js";

const getAllPets = async(req,res)=>{
    try{
        const pets = await petsService.getAll();

        res.send({status:"success", payload:pets})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar obtener las mascotas"})
    }
}

const getPet = async(req,res)=> {
    try{
        const petId = req.params.pid;

        const pet = await petsService.getBy({_id:petId});
        if(!pet) return res.status(404).send({status:"error", error:"Mascota no encontrada"})

        res.send({status:"success", payload:pet})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar obtener la mascota"})
    }
}

const createPet = async(req,res)=> {
    try{
        const newPet = req.body;

        if(!newPet.name || !newPet.specie || !newPet.birthDate) return res.status(400).send({status:"error", error:"Faltan campos obligatorios"})
        if(newPet.owner === "") delete newPet.owner;
        
        const response = await petsService.create(newPet);
        
        res.send({status:"success", payload:response})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar crear la mascota"})
    }
}

const updatePet = async(req,res) =>{
    try{
        const updatedPet = req.body;
        const petId = req.params.pid;

        const pet = await petsService.getPetById(petId);
        if(!pet) return res.status(404).send({status:"error", error:"Mascota no encontrada"})

        const result = await petsService.update(petId, updatedPet);

        res.send({status:"success", payload:result})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar actualizar la mascota"})
    }
}

const deletePet = async(req,res)=> {
    try{
        const petId = req.params.pid;

        const pet = await petsService.getPetById(petId);
        if(!pet) return res.status(404).send({status:"error", error:"Mascota no encontrada"})

        await petsService.delete(petId);

        res.send({status:"success",message:"Mascota eliminada"});
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar eliminar la mascota"})
    }
}

const createPetWithImage = async(req,res) =>{
    try{
        const file = req.file;
        const newPet = req.body;

        if(!newPet.name||!newPet.specie||!newPet.birthDate) return res.status(400).send({status:"error", error:"Faltan campos obligatorios"})
        
        const pet = new PetDTO({
            name: newPet.name,
            specie: newPet.specie,
            birthDate: newPet.birthDate,
            image:`${__dirname}/../public/img/${file.filename}`
        });
        
        const result = await petsService.create(pet);
        
        res.send({status:"success", payload:result})
    }
    catch(error){
        res.status(500).send({status:"error", error:"Error al intentar crear la mascota con imagen"})
    }
}
export default {
    getAllPets,
    createPet,
    getPet,
    updatePet,
    deletePet,
    createPetWithImage
}