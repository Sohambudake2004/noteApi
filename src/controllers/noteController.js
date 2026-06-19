const noteService = require("../services/noteService");

async function createNote(req,res){
    try{
        const {title, content } = req.body;

        if(!title || ! content){
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
        }

        const insertId = await noteService.createNote(title,content);

        return res.status(201).json({
            success: true,
            message: "Note created successfully",
            data:{
                id: insertId,
            },
        });
    } catch (error){
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server error ",
        });
    }

}

async function getAllNotes(req,res){
    try{
        const notes = await noteService.getAllNotes();

        return res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            data: notes,
        });
    }catch(error){
        console.error(error);

        return res.status(500).json({
            success:false,
            message: "Internal Server Error",
        });
    }
}

async function getNoteById(req,res){
    try{
        const {id} = req.params;

        const note = await noteService.getNoteById(id);

        if(!note){
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });

        }

        return res.status(200).json({
            success: true,
            message: "Note fetched successfully",
            data: note,
        });
        
    }catch(error){
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server error",
        });
    }
}

async function updateNote(req,res){
    try{
        const { id } = req.params;
        const  { title, content } = req.body;

        if(!title || !content){
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
            });
        }

        const affectedRows = await noteService.updateNote(
            id,
            title,
            content
        );

        if(affectedRows === 0){
            return res.status(404).json({
                success: false,
                message: "Note not found",  
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
        });

    }catch(error){
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}

//affectedRows = Number of rows changed by the query

async function deleteNote(req, res) {
    try {
        const { id } = req.params;

        const affectedRows = await noteService.deleteNote(id);

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",    
        });
    }
}

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};