import {Url} from '../models/url.model.js'
import { generateUrl } from '../utils/generateCode.js'

const urlShotnerController = async (req,res)=>{
    const URL = req.body.originalUrl;
    // validate the URL
    if(!URL) return res.status(400).json({error: "URL is required"})
    const shortURL = await generateUrl();
    const newUrl = await Url.create({
        originalUrl: URL,
        shortUrl: shortURL
    })
    res.status(201).json({
   shortUrl: `https://shortify-5uwf.onrender.com/sh/new/${shortURL}`
});
    
}

const shortenUrl = async (req, res) => {
    try {
        const { code } = req.params;   

        const urlData = await Url.findOne({ shortUrl: code });

        if (!urlData) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.redirect(urlData.originalUrl);

    } catch (error) {
        return res.status(500).json({ error: "Server error" });
    }
};


export {urlShotnerController, shortenUrl}
