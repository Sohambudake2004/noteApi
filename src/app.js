require("dotenv").config();
const db = require("./config/db");

const express = require("express");

const app = express(); //Create an Express application instance (object)(server) and store it in the variable 'app'.

const PORT = process.env.PORT;

const noteRoutes = require("./routes/noteRoutes");

//Middleware    
app.use(express.json());

app.use("/api/v1/notes", noteRoutes);

//Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 

// async function testDB(){
//     try {
//         const [rows] = await db.query("SELECT 1");

//         console.log("Database connected successfully");

//         console.log(rows);
//     }
//     catch(error){
//         console.log("database connection failed");
//         console.error(error.message);
//     }
// }


