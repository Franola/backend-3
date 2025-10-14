import Adoption from "./models/adoption.model.js";

export default class AdoptionDAO {

    get = (params) =>{
        return Adoption.find(params).populate('pet').populate('owner').lean();
    }

    getBy = (params) =>{
        return Adoption.findOne(params).populate('pet').populate('owner').lean();
    }

    save = (doc) =>{
        return Adoption.create(doc);
    }

    update = (id,doc) =>{
        return Adoption.findByIdAndUpdate(id,{$set:doc}, { new: true })
    }
    
    delete = (id) =>{
        return Adoption.findByIdAndDelete(id);
    }
}