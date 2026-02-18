import { getAllComplaints, creatComplaints } from "../db/qweries.js";
import { isInformation, isTypes, isValue } from "../utils/validation.js";
import JWT from 'jsonwebtoken'
import 'dotenv/config'

export async function postComplite(complaint) {
    if (!isInformation(["category", "message"], complaint)) {
        return { "false": "missing information" }
    }
    if (!isTypes({ category: "", message: "" }, complaint)) {
        return { "false": "one or more of types wrong" }
    }
    const ifValue = isValue(complaint)
    if (Object.keys(ifValue)[0] === "false") {
        return ifValue
     }
    complaint["createdAt"] = new Date()
    await creatComplaints(complaint)
    return { "true": "the complaint add!" }
}

export async function checkPassword(password) {
    if (!isInformation(["password"], password)) {
        return { "false": "missing information" }
    }
    if (!isTypes({ password: "" }, password)) {
        return { "false": "one or more of types wrong" }
    }
    if (password.password === process.env.ADMIN) {
        return {
            token: JWT.sign({
                password: password,
                role: "admin"
            },
                process.env.JWT_SECRET,
                { expiresIn: "10h" }
            )
        }
    }
    return { "false": "password not good" }
}

export function middleware(req, res, next) {
    const { token } = req.headers
    JWT.verify(token, process.env.JWT_SECRET, (err) => {
        if (err) {
            res.status(400)
            res.json({ "false": "token not good" })
        } else {
            next()
        }
    })
}

export async function getAll() {
    const result = await getAllComplaints()
    return result
}

