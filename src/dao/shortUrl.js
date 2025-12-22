import ShortUrl from "../models/short_url.model.js"
export const saveShortUrl = async (shortUrl, longUrl, userId) => {
     const newUrl = new ShortUrl({
        full_url: longUrl,
        short_url: shortUrl,
    })
    
    if(userId){
        newUrl.userId = userId
    }

    newUrl.save()
}

export const getShortUrl = async (shortUrl) => {
    const url = await ShortUrl.findOneAndUpdate({ short_url: shortUrl }, { $inc: { clicks: 1 } })
    return url
}