const db = require("../config/db");

async function createNote(title, content){
    const query = `Insert into notes (title, content) VALUES(?, ?)`;

    const [result] = await db.query(query, [title,content]);

    return result.insertId;

}

// Let's understand each line
// const db = require("../config/db");

// Imports your MySQL pool.

// async function createNote(title, content)

// Receives data from the controller.

// const query = `
//     INSERT INTO notes (title, content)
//     VALUES (?, ?)
// `;

// SQL query with placeholders.

// const [result] = await db.query(query, [title, content]);

// Executes:

// INSERT INTO notes (title, content)
// VALUES ('Learn Node', 'Learn Express')

// safely using parameter binding.

// return result.insertId;

// Returns the newly created note ID.

// Example:

// insertId = 1
// module.exports = {
//     createNote,
// };

// Exports the function so the controller can use it.

// Next Step

// Now create:

// src/controllers/noteController.js


async function getAllNotes(){
    const query = "select * from notes";
    
    const[rows] = await db.query(query);

    return rows;
}

async function getNoteById(id){
    const query = ` select * from notes where id = ?`;

    const[rows] = await db.query(query, [id]);

    return rows[0];
}

async function updateNote(id, title, content){
    const query = ` update notes set title = ? , content = ? where id = ? `;

    const [result] = await db.query(query, [
        title,
        content,
        id,
    ]);

    return result.affectedRows;
}

async function deleteNote(id){
    const query = ` delete from notes where id = ?`;

    const [result] = await db.query(query, [id]);

    return result.affectedRows;

}

module.exports = { createNote, 
                   getAllNotes,
                   getNoteById,
                   updateNote,
                   deleteNote,
                };



