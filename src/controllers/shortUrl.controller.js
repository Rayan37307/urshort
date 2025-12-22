import { createShortUrlServiceWithoutUser } from "../services/shortUrl.service.js";
import ShortUrl from "../models/short_url.model.js";
import { getShortUrl } from "../dao/shortUrl.js";

export const createShortUrl = async (req, res) => {
    const { url } = req.body;
    const shortUrl = await createShortUrlServiceWithoutUser(url)
    res.send(process.env.APP_URL + "/" + shortUrl)
}

export const redirectFromShortUrl = async (req, res) => {
    const { id } = req.params;
    const url = await getShortUrl(id)
    res.redirect(url.full_url)
}