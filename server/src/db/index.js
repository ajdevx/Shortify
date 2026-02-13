import {Url} from '../models/url.model.js'
import mongoose from 'mongoose'
import {DB_NAME} from '../constants.js'

const connectDB = async()=>{
    try {
       const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    }
    catch(error){
        console.log("error connecting to database", error);
        process.exit(1);
    }
}

export default connectDB;
