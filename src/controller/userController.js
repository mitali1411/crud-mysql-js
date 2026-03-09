const {create, getAll, getById, deleteUser, update} = require('../model/userModel');

// Create New User
const createUser = async(req, res) => {
    try {
        const {name, email, age} = req.body;
        if(!name || !email || !age){
            return res.status(400).json({msg: "Fill All fields"})
        }
        const user = await create(name, email, age)
        if(!user){
            return res.status(400).json({msg: "User Not Created"})
        }
        res.status(201).json({msg: "User Created Successfully", user: {id: user.insertId, name, email, age}})
    } catch (error) {
        res.status(500).json({msg: "Server Error", error: error.message})
    }
}

// Get all users
const getAllUsers = async(req, res) => {
    try {
        const user = await getAll();
        if(!user){
           return res.status(404).json({msg: "No User Found"})
        }
        res.status(200).json({msg: "all users", user})
    } catch (error) {
        res.status(500).json({msg: "Server Error", error: error.message})
    }
}

// Get User By ID
const getSingleUser = async(req, res) => {
    try {
        const user = await getById(req.params.id);
        if(!user){
            return res.status(404).json({msg: "User not found"})
        }
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({msg: "Internal Server Error"})
    }
}

// Update User
const updatedUser = async(req, res) => {
    try {
        const id = req.params.id;
        const {name, email, age} = req.body;

        const user = await update(id, name, email, age);
        if(!user){
            return res.status(400).json({msg: "Cannot update user"})
        }
        return res.status(200).json({msg: "User Updated Successfully", user})
    } catch (error) {
        return res.status(500).json({msg: "Internal Server Error"})
    }
}

// Delete User 
const removeUser = async(req, res) => {
    try {
        const user = await deleteUser(req.params.id);
        return res.status(200).json({msg: "User Removed Successfuly"})
    } catch (error) {
        res.status(500).json({msg: "Internal Server Error"})
    }
}

module.exports = {createUser, getAllUsers, getSingleUser, updatedUser, removeUser}