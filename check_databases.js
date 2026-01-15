const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';

async function checkDatabases() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✓ Connecté à MongoDB');

    // Lister toutes les bases de données
    const databases = await client.db().admin().listDatabases();
    console.log('\n📊 Bases de données disponibles :');
    databases.databases.forEach(db => {
      console.log(`  - ${db.name} (${db.sizeOnDisk} bytes)`);
    });

    // Vérifier spécifiquement la base TaskManager
    if (databases.databases.some(db => db.name === 'TaskManager')) {
      console.log('\n✅ La base "TaskManager" existe !');

      const db = client.db('TaskManager');
      const collections = await db.listCollections().toArray();

      console.log('\n📋 Collections dans TaskManager :');
      for (const collection of collections) {
        const count = await db.collection(collection.name).countDocuments();
        console.log(`  - ${collection.name}: ${count} documents`);
      }
    } else {
      console.log('\n❌ La base "TaskManager" n\'existe pas');
    }

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
    console.log('\n✓ Connexion fermée');
  }
}

checkDatabases();