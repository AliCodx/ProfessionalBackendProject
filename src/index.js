import express from "express"
import connectDB from './db/index.js'
import 'dotenv/config'

const app = express();


app.listen(process.env.PORT,()=>{
    console.log(`Application is listening on Port ${process.env.PORT}`);
})

connectDB();


