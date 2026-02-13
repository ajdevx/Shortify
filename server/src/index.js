import dotenv from 'dotenv/config'

import {app} from './app.js'
import connectDB from './db/index.js'


connectDB()
.then(()=>{
    app.on('error', ()=>{
        console.log("error mongodb not able to talk to server", error);
    })
    app.listen(process.env.PORT,()=>{
        console.log(`server is running on port ${process.env.PORT}`);
    })
    console.log("connected to database successfully");
})
.catch((error)=>{
    console.log("error connecting to database", error);
    process.exit(1);
})


