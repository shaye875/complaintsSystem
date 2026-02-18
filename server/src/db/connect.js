import { MongoClient } from "mongodb"
import 'dotenv/config'

export async function getColllectionComplaints() {
    const client = new MongoClient(process.env.URL)
    await client.connect()
    const usersDb = client.db(process.env.DATABASE)
    const collectionComplaints = usersDb.collection("complaints")
    return collectionComplaints
}
