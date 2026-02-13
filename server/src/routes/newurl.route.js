import { Router  } from "express"
const router = Router()

import { shortenUrl } from "../controllers/url.controller.js"

router.route('/new/:code') // http://localhost:4000/sh/new/
    .get(shortenUrl)

export default router