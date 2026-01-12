const net = require('net');

// Tester la connexion
const client = net.createConnection(27017, 'localhost', () => {
    console.log('✅ Connecté à MongoDB');
    
    // Construire un message MongoDB pour lister les bases
    const message = Buffer.from(JSON.stringify({
        listDatabases: 1,
        $db: 'admin'
    }));
    
    // Envoyer (format simplifié)
    client.write(message);
});

client.on('data', (data) => {
    console.log('Réponse reçue (premiers 200 caractères):');
    console.log(data.toString().substring(0, 200));
    client.end();
});

client.on('error', (err) => {
    console.error('❌ Erreur:', err.message);
});
