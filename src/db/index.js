import mongoose from "mongoose";
import DB_NAME from '../constants.js'

const connectDB = async ()=>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.CLUSTER_URL}/${DB_NAME}`);
        console.log(`MongoDB Connected ::`, connectionInstance); //.connection.host
    } catch (error) {
        console.log(`MongoDB Connection Failed :: ${error}`);
        throw error.message;
    }
}
export default connectDB;