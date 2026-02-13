import { Router  } from "express"
const router = Router()
import { urlShotnerController } from "../controllers/url.controller.js"

router.route("/shotner")
    .post(urlShotnerController)


export default router