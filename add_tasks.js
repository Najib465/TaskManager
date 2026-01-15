const { MongoClient } = require('mongodb');

async function addTasks() {
    const client = new MongoClient('mongodb://localhost:27017');
    
    try {
        await client.connect();
        const db = client.db('TaskManager');
        const collection = db.collection('tasks');
        
        // Nettoyer si nécessaire
        await collection.deleteMany({});
        
        // Ajouter des tâches
        const tasks = [
            {
                title: "Configurer MongoDB",
                description: "Configurer la connexion à la base de données",
                status: "completed",
                priority: "high",
                createdDate: new Date(),
                dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
                tags: ["mongodb", "setup", "database"]
            },
            {
                title: "Développer l'API",
                description: "Créer les endpoints REST",
                status: "in progress",
                priority: "medium",
                createdDate: new Date(),
                assignedTo: "Développeur",
                estimatedHours: 8
            },
            {
                title: "Tests unitaires",
                description: "Écrire les tests pour les modules",
                status: "pending",
                priority: "low",
                createdDate: new Date(),
                tags: ["testing", "quality"]
            },
            {
                title: "Documentation",
                description: "Rédiger la documentation technique",
                status: "todo",
                priority: "medium",
                createdDate: new Date()
            },
            {
                title: "Déploiement",
                description: "Déployer l'application en production",
                status: "pending",
                priority: "high",
                createdDate: new Date(),
                dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            }
        ];
        
        const result = await collection.insertMany(tasks);
        console.log(`✅ ${result.insertedCount} tâches ajoutées à la collection 'tasks'`);
        console.log("\n🎯 Dans MongoDB Compass :");
        console.log("1. Actualisez (F5 ou bouton REFRESH)");
        console.log("2. Vous verrez les 5 tâches");
        console.log("3. Cliquez sur une tâche pour voir les détails");
        
    } catch (err) {
        console.error("❌ Erreur:", err.message);
    } finally {
        await client.close();
    }
}

addTasks();
