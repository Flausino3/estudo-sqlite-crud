const User = require('../models/user');

// criar usuario

exports.createUser = async(req, res)=>{
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
        
    } catch (err) {
        res.status(400).json({error: err.message})
    }
}

exports.getUsers = async(req, res)=>{
    try{
    const users = await User.findAll();
    res.json(users);
    }
    catch (err){
        res.status(400).json({error: err.message})
    }
}