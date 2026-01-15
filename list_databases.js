const { MongoClient } = require('mongodb');

async function listAllDatabases() {
    const client = new MongoClient('mongodb://localhost:27017');
    
    try {
        await client.connect();
        
        // Lister toutes les bases
        const adminDb = client.db('admin');
        const result = await adminDb.admin().listDatabases();
        
        console.log("=== BASES DE DONNÉES DISPONIBLES ===");
        result.databases.forEach(db => {
            console.log(`\n📊 ${db.name} (${(db.sizeOnDisk/1024/1024).toFixed(2)} MB)`);
        });
        
        // Détails pour Taskmanager.db
        console.log("\n=== RECHERCHE DE 'Taskmanager.db' ===");
        const taskmanagerExists = result.databases.find(d => d.name === 'Taskmanager.db');
        if (taskmanagerExists) {
            console.log("✅ Taskmanager.db existe");
            
            // Voir ses collections
            const taskmanagerDb = client.db('Taskmanager.db');
            const collections = await taskmanagerDb.listCollections().toArray();
            
            if (collections.length > 0) {
                console.log(`📁 Collections (${collections.length}):`);
                collections.forEach(col => {
                    console.log(`   - ${col.name}`);
                });
            } else {
                console.log("ℹ️ Base vide - aucune collection");
            }
        } else {
            console.log("❌ Taskmanager.db n'existe pas");
            console.log("Conseil: Votre projet utilise probablement une autre base");
        }
        
    } catch (err) {
        console.error("Erreur:", err.message);
    } finally {
        await client.close();
    }
}

listAllDatabases();
