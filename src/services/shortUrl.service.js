import ShortUrl from "../models/short_url.model.js"
import { generateNanoId } from "../utils/helper.js"

export const createShortUrlService = (url) => {
     const shortUrl = generateNanoId(7)
    const newUrl = new ShortUrl({
        full_url: url,
        short_url: shortUrl,
    })    

    newUrl.save()
    return shortUrl
}