const express = require("express")
const router = express.Router();


const {addToCart, getCart} = require("../controllers/cartController")
const auth = require("../middlewares/isAuth")


router.post("/", auth, addToCart);

router.get("/", auth, getCart )

module.exports = router;