import Pet from "./models/pet.model.js";

export default class PetDAO {

    get = (params) =>{
        return Pet.find(params)
    }

    getBy = (params) =>{
        return Pet.findOne(params);
    }

    save = (doc) =>{
        return Pet.create(doc);
    }

    update = (id,doc) =>{
        return Pet.findByIdAndUpdate(id,{$set:doc}, { new: true })
    }

    delete = (id) =>{
        return Pet.findByIdAndDelete(id);
    }
}