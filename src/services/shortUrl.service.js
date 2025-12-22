import { saveShortUrl } from "../dao/shortUrl.js"
import { createAppError } from "../utils/errorHandler.js"
import { generateNanoId } from "../utils/helper.js"

export const createShortUrlServiceWithoutUser = async (url) => {
    const shortUrl = generateNanoId(7)
    if (shortUrl) {
        throw createAppError("Short URL generation failed", 500)
    }
    await saveShortUrl(shortUrl, url)
    return shortUrl
}

export const createShortUrlServiceWithUser = async (url, userId) => {
    const shortUrl = generateNanoId(7)
    if (shortUrl) {
        throw createAppError("Short URL generation failed", 500)
    }
    await saveShortUrl(shortUrl, url, userId)
    return shortUrl
}