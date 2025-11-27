import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import bcrypt from "bcrypt"
import dotenv from "dotenv"
import mongoose from "mongoose"
import multer from "multer"
import helmet from "helmet"
import path from "path"
import morgan from "morgan"
import { fileURLToPath } from "url"
import User from "./models/user.js"

// configulation
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
dotenv.config()

// setting express server
const app = express()
// app.use(express.json()) // use bodyParser
app.use(bodyParser.json({ extended: true })) // convert string to json same as express.json()
app.use(bodyParser.urlencoded({ extended: true })) // extended: false = แปลงเฉพาะข้อมูล string. แต่ true = แปลงทุก type

app.use(helmet()) //Helmet = (Express-Middleware) handle header security
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }))
/* origin = protocol + domain + port เป็นตัวบอกว่า Request มาจากไหนนั่นเอง.
   crossOriginResourcePolicy เป็นส่วนหนึ่งของ Helmet ที่ควบคุมว่า ไฟล์หรือ resource จากเซิร์ฟเวอร์ของคุณจะถูกโหลดจาก origin อื่นได้หรือไม่
    same-origin = อนุญาตเฉพาะ origin เดียวกันเท่านั้น
    same-site = อนุญาตเฉพาะเว็บไซต์ในไซต์เดียวกัน
    cross-origin = อนุญาตทุก origin
*/
app.use(cors()) // enable cross origin
app.use(morgan()) // HTTP request logger for Express

// setting BE path
const buildPath = path.join(__dirname, "build")
app.use(express.static(buildPath))

// file storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // setting location file upload.
    cb(null, "build/assets")
  },
  filename: function (req, file, cb) {
    // setting name file upload can concat name here.
    cb(null, file.originalname)
  },
})
const upload = multer({ storage })
const PORT = process.env.PORT || 4001

// mongodb setup
mongoose
  .connect(process.env.MOGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log("server is running on port: " + PORT)
    })
    User.find({}, { firstName: 1, location: 1 }).then(console.log)
  })
  .catch((e) => {
    console.log("server error: " + e)
  })
