import test from "node:test"
import assert from "node:assert"
import { postComplite } from "../src/services/complaints.service.js"

test('submit complite', async () => {
    assert.deepEqual(await postComplite({ category: "", message: "message" }), { "false": "category not exist" })
    assert.deepEqual(await postComplite({ category: "אוכל", message: "" }), { "false": "messages empty" })
    assert.deepEqual(await postComplite({ message: "" }), { "false": "missing information" })
})

test("check if post complit work", async () => {
    const res = await fetch("http://localhost:3000/api/complaints", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "category": "אוכל",
            "message": "2עלתה בהצלחה הודעה"
        })
    })
    const data = await res.json()
    assert.deepEqual(data, { "true": "the complaint add!" })
})

test("check if get complit work", async () => {
    const res = await fetch("http://localhost:3000/api/complaints", {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
    const data = await res.json()
    assert.deepEqual(data, { "false": "token not good" })
})

test("check if post password work", async () => {
    const res = await fetch("http://localhost:3000/api/admin/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "password": "123"
        })
    })
    const data = await res.json()
    assert.deepEqual(data, { "false": "password not good" })
})

test("check if post password work", async () => {
    const res = await fetch("http://localhost:3000/api/admin/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            "password": "12345"
        })
    })
    const data = await res.json()
    const res2 = await fetch("http://localhost:3000/api/complaints", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "token":data.token
        }
    })
    const data2 = await res2.json()
    assert.deepEqual(typeof data2,typeof [])
})

