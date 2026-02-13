import { customAlphabet } from 'nanoid'
import { Url } from '../models/url.model.js'


const generateUrl = async () => {
    const nanoid = customAlphabet('123456789abcdefghijklmnpqrstuvwxyz', 6);
    let shortUrl;
    let exists = true;

    while (exists) {
        shortUrl = `${nanoid()}`;
        exists = await Url.findOne({ shortUrl });
    }

    return shortUrl;
}

export { generateUrl }