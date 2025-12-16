import express from 'express'
import dotenv from 'dotenv'
import connectDB from './src/config/mongo.config.js'
import shortUrlRoute from './src/routes/shortUrl.route.js'
dotenv.config("./.env")

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api", shortUrlRoute)

app.get("/:id", async (req, res) => {
    const id = req.params.id
    const url = await ShortUrl.findOne({ short_url: id})
    res.redirect(url.full_url)
})
app.listen(3000, () => {
    connectDB()
    console.log("app is running on http://localhost:3000")
})

// GET - Redirection
// POST - Create short url