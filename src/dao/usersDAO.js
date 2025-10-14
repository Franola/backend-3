import User from './models/user.model.js';

export default class UserDAO {
    
    get = (params) =>{
        return User.find(params);
    }

    getBy = (params) =>{
        return User.findOne(params);
    }

    save = (doc) =>{
        return User.create(doc);
    }

    update = (id,doc) =>{
        return User.findByIdAndUpdate(id,{$set:doc}, { new: true })
    }

    delete = (id) =>{
        return User.findByIdAndDelete(id);
    }
}