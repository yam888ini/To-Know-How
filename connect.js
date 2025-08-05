const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb+srv://yamini:yaminisiva1@cluster0.h6fpt2h.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: false,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB!");

    const db = client.db("to_know_how");
    const users = db.collection("users");

    // Insert one
    await users.insertOne({
      name: "Yamini",
      email: "yamini@example.com",
      phone: "9876543210"
    });
    console.log("📥 User inserted!");

    // Read all
    const allUsers = await users.find().toArray();
    console.log("📄 All users:", allUsers);

  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

run();
