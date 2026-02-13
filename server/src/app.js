import express from 'express'
const app = express()
import cors from "cors";
app.use(cors())

app.use(express.json({ limit: "5kb" }));

import Urlroute from './routes/url.route.js'
import NewUrlroute from './routes/newurl.route.js'
app.use("/app/v1/url", Urlroute)
app.use("/sh", NewUrlroute)

export {app}