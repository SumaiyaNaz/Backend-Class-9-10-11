import dns from 'dns'
dns.setServers(['8.8.8.8','1.1.1.1'])
import express from 'express'
import connectDB from "./Config/db.js"
import dotenv from 'dotenv'
import { authroute } from './Routes/AuthRoutes.js'
import Users from './Models/UserSchema.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express()

//As we have use env variable in our db.js file thats y we use this
dotenv.config()
 
//Function call to coonect data base
connectDB()

//To check if the varaible in env file is correct or not
//console.log(process.env.CONNECTIONSTRING);

//Cors to allow cross origin to communicte forntend and backend
//now its allow all origin means kisi bhi path sy chaly ga
app.use(cors({
    origin : 'http://localhost:5173', //frontend url and add host url also or jab zyada links hon to array mein dein gein
    credentials:true,
    
})) 

//Middleware to parse data
app.use(express.json())

//Middleware to store token in cookies
app.use(cookieParser())
//console.log(cookieParser);

//Initial get request to check if server is working or not
app.get('/',(req,res)=>{
    res.json({
        message : 'Server is running successfully'
    })
})

//Base url / route
app.use('/api/v1/auth' , authroute)
//Base url hum ny is liy set kia hy q ky api zyada hein , base url se karny sy api call easy hota hy
//authroute is mein sari api hein with end points
//to run apis we have to write like this http://localhost:5173/api/v1/auth/routename , then if we write user then it goes to AuthRoutes.js and check that api and then run its controller means runs that function

//Creating server
app.listen(process.env.PORT , ()=>{
    console.log('Server is running successfully at' , process.env.PORT);
})