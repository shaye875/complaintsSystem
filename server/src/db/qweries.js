import { getColllectionComplaints } from "./connect.js";

const collection = await getColllectionComplaints()

export async function creatComplaints(complaints){
    const result = await collection.insertOne(complaints)
    return result.insertedId
}

export async function getAllComplaints(){
    const result = await collection.find({}).toArray()
    return result
}


