import express from 'express'
import dotenv from 'dotenv'
import connectDB from './src/config/mongo.config.js'
import shortUrlRoute from './src/routes/shortUrl.route.js'
import ShortUrl from './src/models/short_url.model.js'
import { redirectFromShortUrl } from './src/controllers/shortUrl.controller.js'
import { errorHandler } from './src/utils/errorHandler.js'
dotenv.config("./.env")

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api", shortUrlRoute)

app.get("/:id", redirectFromShortUrl)

app.use(errorHandler)
app.listen(3000, () => {
    connectDB()
    console.log("app is running on http://localhost:3000")
})

// GET - Redirection
// POST - Create short url