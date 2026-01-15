const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'TaskManager';

async function verifyDatabase() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✓ Connecté à MongoDB');

    const db = client.db(dbName);

    // Lister toutes les collections
    const collections = await db.listCollections().toArray();
    console.log('\n📋 Collections dans la base TaskManager:');
    collections.forEach(collection => {
      console.log(`  - ${collection.name}`);
    });

    // Vérifier les utilisateurs
    const users = await db.collection('users').find({}).toArray();
    console.log(`\n👥 Utilisateurs (${users.length}):`);
    users.forEach(user => {
      console.log(`  - ${user.UserName} (${user.Role})`);
    });

    // Vérifier les projets
    const projects = await db.collection('projects').find({}).toArray();
    console.log(`\n📁 Projets (${projects.length}):`);
    projects.forEach(project => {
      console.log(`  - ${project.Name} (${project.Status})`);
    });

    // Vérifier les tâches
    const tasks = await db.collection('tasks').find({}).toArray();
    console.log(`\n✅ Tâches (${tasks.length}):`);
    tasks.forEach(task => {
      console.log(`  - ${task.Title} (${task.Status}) - Priorité: ${task.Priority}`);
    });

    // Vérifier les commentaires
    const comments = await db.collection('comments').find({}).toArray();
    console.log(`\n💬 Commentaires (${comments.length}):`);
    comments.forEach(comment => {
      console.log(`  - "${comment.Content.substring(0, 50)}..."`);
    });

    console.log('\n✅ Vérification terminée avec succès !');

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
    console.log('✓ Connexion fermée');
  }
}

verifyDatabase();