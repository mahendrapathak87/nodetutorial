let MongoClient = require('mongodb').MongoClient;

const dbName = 'myProject';

const url = "mongodb+srv://mahendrapathak87:1cRXajJVCZFiRF4M@cluster0.1cpdnpo.mongodb.net/";


const client = new MongoClient(url);

// Database Name


async function main() {
  // Use connect method to connect to the server
  await client.connect();
  console.log('Connected successfully to server');
  const db = client.db(dbName);
  const collection = db.collection('documents');
    const insertResult = await collection.insertMany([{ name: 'mahendra', age:37 }, { name: 'priti', age:30 }, { name: 'Avaneesh', age:7 }]);
    console.log('Inserted documents =>', insertResult);
  const findResult = await collection.find({}).toArray();
    console.log('Found documents =>', findResult);
  //const result = await collection.insertOne({ name: 'John', age: 30 });
  //  console.log('Inserted document:', result.insertedId);

  // the following code examples can be pasted here...

  return 'done.';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());