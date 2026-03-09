const db = require('../config/db_config')

// Add New User
const create = async (name, email, age) => {
    try {
        const [result] = await db.execute(
            "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
            [name, email, age]
        );
    return result;
    } catch (error) {
        throw error;
    }
}


// Get All Users
const getAll = async() => {
   try {
     const [rows] = await db.execute(
        "SELECT * FROM users"
    )
    return rows;
   } catch (error) {
    throw error;
   }
}

// Get User By ID
const getById = async(id) => {
    try {
        const [rows] = await db.execute(
        "SELECT * FROM users WHERE id = ?",
        [id]
    )
    return rows[0];
    } catch (error) {
        throw error;
    }
}

// Update User
const update = async(id, name, email, age) => {
    try {
        const [result] = await db.execute(
        "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?",
        [name, email, age, id]
    )
    return result
    } catch (error) {
        throw error
    }
}

// Delete User 
const deleteUser = async(id) => {
    try {
        const [result] = await db.execute(
        "DELETE FROM users WHERE id = ?",
        [id]
    )
    return result
    } catch (error) {
        throw error
    }
}

module.exports = {create, getAll, getById, update, deleteUser}
