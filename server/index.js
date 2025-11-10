const port = 4000;
const express = require("express")
const app = express()
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const multer = require("multer")
const path = require("path")
const cors = require("cors");
const { type } = require("os");

app.use(express.json())
const mongo_db = 'mongodb+srv://joshblacc:assignmentomms@nodetuts.ctt2tax.mongodb.net/lesson?retryWrites=true&w=majority&appName=nodetuts'
mongoose.connect(mongo_db).then((res) => {
    console.log("mongodb connected successfully")
}).catch((err) => {
    console.log("mongodb could not connect" + err)
})
app.use(cors())

app.get("/", (req, res) => {
    res.send("Express App is running")
})

const storage = multer.diskStorage({
    destination: (req, res, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        let ext = path.extname(file.originalname)
        let name = file.fieldname
        cb(null, name + Date.now() + ext)
    }
})

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 2
    }
})
app.use("/images", express.static('upload/images'))
app.post("/upload", upload.single('product'), (req, res) => {
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.fieldname}`
    })
})

const Product = mongoose.model({
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    new_price: {
        type: Number,
        required: true,
    },
    old_price: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now()
    },
    avalable: {
        type: Boolean,
        default: true,
    },
})


app.post('/addproduct', async (req, res) => {
    let id;
    const allProduct = Product.find({})
    const separate = allProduct.slice(-1)
    const lastProduct = separate[0]
    if (lastProduct.length > 0) {
        let lastArray = lastProduct.id
        let lastArrayid = lastArray.id
        id = lastArrayid + 1;
    }
    else {
        id = 0;
    }
    const product = new Product({
        id: id,
        name: req.body.name,
        image: req.body.image,
        category: req.body.category,
        new_price: req.body.category,
        old_price: req.body.old_price
    })
    console.log(product)
    await product.save()
    console.log("saved")
    res.json({
        success: true,
        name: req.body.name
    })
})
app.post('/removeproduct', async (req, res) => {
    const product = await Product.findOneAndDelete({ id: req.body.name })
    console.log("Successfully deleted")
    res.json({
        success: 1,
        message: "the user is successfully registered"
    })
})
pp.get('/allproduct', async (req, res) => {
    const product = await Product.find({})
    console.log("Successfully found")
    res.json({
        success: 1,
        message: "the user is successfully registered",
        product
    })
})
app.listen(port, () => {
    console.log(`Server is running on port ${PORT}`);
});