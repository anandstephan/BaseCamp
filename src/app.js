import express from 'express'
import cors from 'cors'
import healthCheckRoute from './routes/healthcheck.route.js'
const app = express()

app.use(cors({
        origin:process.env.ORIGIN,
        credentials:true,   
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type","Authorization"]
}))
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))

app.use('/api/v1/healthCheck',healthCheckRoute)



export default app