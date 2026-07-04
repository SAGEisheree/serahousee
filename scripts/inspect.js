const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'marketplace';

(async function(){
  if(!uri){
    console.error('MONGODB_URI not set');
    process.exit(1);
  }
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);
  const sellers = db.collection('sellers');
  const all = await sellers.find({}).toArray();
  console.log('ALL:', all);
  const one = await sellers.findOne({ slug: 'red-oven' });
  console.log('FIND red-oven ->', one);
  await client.close();
})();
