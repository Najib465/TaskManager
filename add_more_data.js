const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'TaskManager';

async function addMoreData() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✓ Connecté à MongoDB');

    const db = client.db(dbName);

    // Ajouter plus d'utilisateurs
    const existingUsers = await db.collection('users').countDocuments();
    console.log(`Utilisateurs existants: ${existingUsers}`);

    const additionalUsers = [
      {                                                  
        _id: "dev-user-1",
        UserName: "developer1@taskmanager.com",
        Email: "developer1@taskmanager.com",
        EmailConfirmed: true,
        Role: "MEMBER",
        NormalizedUserName: "DEVELOPER1@TASKMANAGER.COM",
        NormalizedEmail: "DEVELOPER1@TASKMANAGER.COM",
        PasswordHash: "$2a$11$hashedpasswordhere",
        SecurityStamp: "security-stamp-dev1",
        ConcurrencyStamp: "concurrency-stamp-dev1"
      },
      {
        _id: "dev-user-2",
        UserName: "developer2@taskmanager.com",
        Email: "developer2@taskmanager.com",
        EmailConfirmed: true,
        Role: "MEMBER",
        NormalizedUserName: "DEVELOPER2@TASKMANAGER.COM",
        NormalizedEmail: "DEVELOPER2@TASKMANAGER.COM",
        PasswordHash: "$2a$11$hashedpasswordhere",
        SecurityStamp: "security-stamp-dev2",
        ConcurrencyStamp: "concurrency-stamp-dev2"
      },
      {
        _id: "qa-user-1",
        UserName: "qa@taskmanager.com",
        Email: "qa@taskmanager.com",
        EmailConfirmed: true,
        Role: "MEMBER",
        NormalizedUserName: "QA@TASKMANAGER.COM",
        NormalizedEmail: "QA@TASKMANAGER.COM",
        PasswordHash: "$2a$11$hashedpasswordhere",
        SecurityStamp: "security-stamp-qa",
        ConcurrencyStamp: "concurrency-stamp-qa"
      },
      {
        _id: "manager-user-2",
        UserName: "manager2@taskmanager.com",
        Email: "manager2@taskmanager.com",
        EmailConfirmed: true,
        Role: "MANAGER",
        NormalizedUserName: "MANAGER2@TASKMANAGER.COM",
        NormalizedEmail: "MANAGER2@TASKMANAGER.COM",
        PasswordHash: "$2a$11$hashedpasswordhere",
        SecurityStamp: "security-stamp-mgr2",
        ConcurrencyStamp: "concurrency-stamp-mgr2"
      }
    ];

    if (existingUsers < 7) {
      await db.collection('users').insertMany(additionalUsers);
      console.log('✓ Utilisateurs supplémentaires ajoutés');
    }

    // Ajouter plus de projets
    const existingProjects = await db.collection('projects').countDocuments();
    console.log(`Projets existants: ${existingProjects}`);

    const additionalProjects = [
      {
        _id: "550e8400-e29b-41d4-a716-446655440010",
        Name: "Refonte Site E-commerce",
        Description: "Modernisation complète du site e-commerce avec React et Node.js",
        StartDate: new Date("2024-03-01"),
        EndDate: new Date("2024-08-01"),
        Status: "IN_PROGRESS",
        CreatorId: "admin-user-id",
        ManagerId: "manager-user-2"
      },
      {
        _id: "550e8400-e29b-41d4-a716-446655440011",
        Name: "API REST Backend",
        Description: "Développement d'une API REST robuste pour les services internes",
        StartDate: new Date("2024-01-20"),
        EndDate: new Date("2024-04-20"),
        Status: "COMPLETED",
        CreatorId: "manager-user-id",
        ManagerId: "manager-user-id"
      },
      {
        _id: "550e8400-e29b-41d4-a716-446655440012",
        Name: "Application Mobile iOS",
        Description: "Développement d'une application mobile native iOS",
        StartDate: new Date("2024-04-01"),
        EndDate: null,
        Status: "PLANNING",
        CreatorId: "manager-user-2",
        ManagerId: "manager-user-2"
      },
      {
        _id: "550e8400-e29b-41d4-a716-446655440013",
        Name: "Migration Cloud",
        Description: "Migration de l'infrastructure vers le cloud AWS",
        StartDate: new Date("2024-02-15"),
        EndDate: new Date("2024-05-15"),
        Status: "ON_HOLD",
        CreatorId: "admin-user-id",
        ManagerId: "manager-user-id"
      }
    ];

    if (existingProjects < 6) {
      await db.collection('projects').insertMany(additionalProjects);
      console.log('✓ Projets supplémentaires ajoutés');
    }

    // Ajouter beaucoup plus de tâches
    const existingTasks = await db.collection('tasks').countDocuments();
    console.log(`Tâches existantes: ${existingTasks}`);

    const additionalTasks = [
      // Tâches pour le projet Développement Web (existant)
      {
        _id: "660e8400-e29b-41d4-a716-446655440010",
        Title: "Tests unitaires",
        Description: "Écriture et exécution des tests unitaires pour tous les composants",
        Priority: "MEDIUM",
        Status: "A_FAIRE",
        CreatedAt: new Date("2024-02-15"),
        DueDate: new Date("2024-03-15"),
        EstimatedHours: 40,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440000",
        AssignedUserId: "dev-user-1"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440011",
        Title: "Documentation API",
        Description: "Rédaction de la documentation technique de l'API",
        Priority: "LOW",
        Status: "EN_COURS",
        CreatedAt: new Date("2024-02-20"),
        DueDate: new Date("2024-03-01"),
        EstimatedHours: 16,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440000",
        AssignedUserId: "member-user-id"
      },

      // Tâches pour le nouveau projet Refonte Site E-commerce
      {
        _id: "660e8400-e29b-41d4-a716-446655440012",
        Title: "Analyse des besoins métier",
        Description: "Recueillir et analyser les besoins des utilisateurs finaux",
        Priority: "HIGH",
        Status: "TERMINE",
        CreatedAt: new Date("2024-03-01"),
        DueDate: new Date("2024-03-10"),
        EstimatedHours: 24,
        RealHours: 20,
        ProjectId: "550e8400-e29b-41d4-a716-446655440010",
        AssignedUserId: "manager-user-2"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440013",
        Title: "Design de l'interface utilisateur",
        Description: "Création des maquettes et prototypes UI/UX",
        Priority: "HIGH",
        Status: "EN_COURS",
        CreatedAt: new Date("2024-03-05"),
        DueDate: new Date("2024-03-25"),
        EstimatedHours: 32,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440010",
        AssignedUserId: "dev-user-2"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440014",
        Title: "Intégration système de paiement",
        Description: "Implémentation sécurisée du système de paiement en ligne",
        Priority: "HIGH",
        Status: "A_FAIRE",
        CreatedAt: new Date("2024-03-10"),
        DueDate: new Date("2024-04-10"),
        EstimatedHours: 48,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440010",
        AssignedUserId: "dev-user-1"
      },

      // Tâches pour le projet API REST Backend
      {
        _id: "660e8400-e29b-41d4-a716-446655440015",
        Title: "Modélisation de la base de données",
        Description: "Conception du schéma de base de données relationnelle",
        Priority: "HIGH",
        Status: "TERMINE",
        CreatedAt: new Date("2024-01-22"),
        DueDate: new Date("2024-01-30"),
        EstimatedHours: 20,
        RealHours: 18,
        ProjectId: "550e8400-e29b-41d4-a716-446655440011",
        AssignedUserId: "manager-user-id"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440016",
        Title: "Développement endpoints CRUD",
        Description: "Implémentation des opérations CRUD pour toutes les entités",
        Priority: "HIGH",
        Status: "TERMINE",
        CreatedAt: new Date("2024-02-01"),
        DueDate: new Date("2024-02-28"),
        EstimatedHours: 60,
        RealHours: 55,
        ProjectId: "550e8400-e29b-41d4-a716-446655440011",
        AssignedUserId: "dev-user-1"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440017",
        Title: "Tests d'intégration",
        Description: "Écriture et exécution des tests d'intégration automatisés",
        Priority: "MEDIUM",
        Status: "TERMINE",
        CreatedAt: new Date("2024-03-01"),
        DueDate: new Date("2024-03-15"),
        EstimatedHours: 24,
        RealHours: 22,
        ProjectId: "550e8400-e29b-41d4-a716-446655440011",
        AssignedUserId: "qa-user-1"
      },

      // Tâches pour le projet Application Mobile iOS
      {
        _id: "660e8400-e29b-41d4-a716-446655440018",
        Title: "Configuration environnement Xcode",
        Description: "Mise en place de l'environnement de développement iOS",
        Priority: "MEDIUM",
        Status: "A_FAIRE",
        CreatedAt: new Date("2024-04-01"),
        DueDate: new Date("2024-04-05"),
        EstimatedHours: 8,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440012",
        AssignedUserId: "dev-user-2"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440019",
        Title: "Architecture MVVM",
        Description: "Mise en place de l'architecture MVVM dans l'application",
        Priority: "HIGH",
        Status: "A_FAIRE",
        CreatedAt: new Date("2024-04-05"),
        DueDate: new Date("2024-04-20"),
        EstimatedHours: 32,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440012",
        AssignedUserId: "dev-user-1"
      },

      // Tâches pour le projet Migration Cloud
      {
        _id: "660e8400-e29b-41d4-a716-446655440020",
        Title: "Audit infrastructure actuelle",
        Description: "Analyse complète de l'infrastructure existante",
        Priority: "HIGH",
        Status: "EN_REVUE",
        CreatedAt: new Date("2024-02-15"),
        DueDate: new Date("2024-02-28"),
        EstimatedHours: 16,
        RealHours: 14,
        ProjectId: "550e8400-e29b-41d4-a716-446655440013",
        AssignedUserId: "admin-user-id"
      },
      {
        _id: "660e8400-e29b-41d4-a716-446655440021",
        Title: "Plan de migration détaillé",
        Description: "Élaboration du plan de migration vers AWS avec calendrier",
        Priority: "HIGH",
        Status: "EN_COURS",
        CreatedAt: new Date("2024-03-01"),
        DueDate: new Date("2024-03-15"),
        EstimatedHours: 24,
        RealHours: null,
        ProjectId: "550e8400-e29b-41d4-a716-446655440013",
        AssignedUserId: "manager-user-id"
      }
    ];

    if (existingTasks < 15) {
      await db.collection('tasks').insertMany(additionalTasks);
      console.log('✓ Tâches supplémentaires ajoutées');
    }

    // Ajouter plus de commentaires
    const existingComments = await db.collection('comments').countDocuments();
    console.log(`Commentaires existants: ${existingComments}`);

    const additionalComments = [
      {
        _id: "770e8400-e29b-41d4-a716-446655440010",
        Content: "Les tests unitaires sont essentiels pour la qualité du code. N'oubliez pas de couvrir les cas d'erreur.",
        CreatedAt: new Date("2024-02-16"),
        TaskId: "660e8400-e29b-41d4-a716-446655440010",
        UserId: "manager-user-id"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440011",
        Content: "La documentation doit être claire et compréhensible pour les développeurs externes.",
        CreatedAt: new Date("2024-02-21"),
        TaskId: "660e8400-e29b-41d4-a716-446655440011",
        UserId: "admin-user-id"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440012",
        Content: "L'analyse des besoins est terminée. Les spécifications sont validées par le client.",
        CreatedAt: new Date("2024-03-10"),
        TaskId: "660e8400-e29b-41d4-a716-446655440012",
        UserId: "manager-user-2"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440013",
        Content: "Les maquettes UI/UX sont superbes ! Le client est satisfait du design.",
        CreatedAt: new Date("2024-03-12"),
        TaskId: "660e8400-e29b-41d4-a716-446655440013",
        UserId: "member-user-id"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440014",
        Content: "Pour le paiement, nous utiliserons Stripe. La sécurité est notre priorité.",
        CreatedAt: new Date("2024-03-11"),
        TaskId: "660e8400-e29b-41d4-a716-446655440014",
        UserId: "admin-user-id"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440015",
        Content: "Le schéma de base de données est optimisé. Nous avons prévu les index nécessaires.",
        CreatedAt: new Date("2024-01-30"),
        TaskId: "660e8400-e29b-41d4-a716-446655440015",
        UserId: "dev-user-1"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440016",
        Content: "Tous les endpoints CRUD sont implémentés et testés manuellement. Prêt pour les tests automatisés.",
        CreatedAt: new Date("2024-02-25"),
        TaskId: "660e8400-e29b-41d4-a716-446655440016",
        UserId: "dev-user-1"
      },
      {
        _id: "770e8400-e29b-41d4-a716-446655440017",
        Content: "Tests d'intégration passés avec succès. 95% de couverture de code atteinte.",
        CreatedAt: new Date("2024-03-14"),
        TaskId: "660e8400-e29b-41d4-a716-446655440017",
        UserId: "qa-user-1"
      }
    ];

    if (existingComments < 10) {
      await db.collection('comments').insertMany(additionalComments);
      console.log('✓ Commentaires supplémentaires ajoutés');
    }

    console.log('\n✅ Données supplémentaires ajoutées avec succès !');

    // Afficher le résumé final
    const finalUsers = await db.collection('users').countDocuments();
    const finalProjects = await db.collection('projects').countDocuments();
    const finalTasks = await db.collection('tasks').countDocuments();
    const finalComments = await db.collection('comments').countDocuments();

    console.log('\n📊 Résumé final :');
    console.log(`👥 Utilisateurs: ${finalUsers} (+${finalUsers - existingUsers})`);
    console.log(`📁 Projets: ${finalProjects} (+${finalProjects - existingProjects})`);
    console.log(`✅ Tâches: ${finalTasks} (+${finalTasks - existingTasks})`);
    console.log(`💬 Commentaires: ${finalComments} (+${finalComments - existingComments})`);

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
    console.log('✓ Connexion fermée');
  }
}

addMoreData();