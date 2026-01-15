const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const dbName = 'TaskManager';

async function seedDatabase() {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✓ Connecté à MongoDB');

    const db = client.db(dbName);

    // Vérifier si la base est vide
    const collections = await db.listCollections().toArray();
    console.log(`Collections existantes: ${collections.map(c => c.name).join(', ')}`);

    // Créer des utilisateurs de test
    const usersCount = await db.collection('users').countDocuments();
    if (usersCount === 0) {
      const users = [
        {
          _id: "admin-user-id",
          UserName: "admin@taskmanager.com",
          Email: "admin@taskmanager.com",
          EmailConfirmed: true,
          Role: "ADMIN",
          NormalizedUserName: "ADMIN@TASKMANAGER.COM",
          NormalizedEmail: "ADMIN@TASKMANAGER.COM",
          PasswordHash: "$2a$11$hashedpasswordhere", // Mot de passe: Admin@123
          SecurityStamp: "security-stamp",
          ConcurrencyStamp: "concurrency-stamp"
        },
        {
          _id: "manager-user-id",
          UserName: "manager@taskmanager.com",
          Email: "manager@taskmanager.com",
          EmailConfirmed: true,
          Role: "MANAGER",
          NormalizedUserName: "MANAGER@TASKMANAGER.COM",
          NormalizedEmail: "MANAGER@TASKMANAGER.COM",
          PasswordHash: "$2a$11$hashedpasswordhere", // Mot de passe: Manager@123
          SecurityStamp: "security-stamp-2",
          ConcurrencyStamp: "concurrency-stamp-2"
        },
        {
          _id: "member-user-id",
          UserName: "member@taskmanager.com",
          Email: "member@taskmanager.com",
          EmailConfirmed: true,
          Role: "MEMBER",
          NormalizedUserName: "MEMBER@TASKMANAGER.COM",
          NormalizedEmail: "MEMBER@TASKMANAGER.COM",
          PasswordHash: "$2a$11$hashedpasswordhere", // Mot de passe: Member@123
          SecurityStamp: "security-stamp-3",
          ConcurrencyStamp: "concurrency-stamp-3"
        }
      ];

      await db.collection('users').insertMany(users);
      console.log('✓ Utilisateurs créés');
    }

    // Créer des projets de test
    const projectsCount = await db.collection('projects').countDocuments();
    if (projectsCount === 0) {
      const projects = [
        {
          _id: "550e8400-e29b-41d4-a716-446655440000",
          Name: "Projet Développement Web",
          Description: "Développement d'une application web moderne avec ASP.NET Core",
          StartDate: new Date("2024-01-15"),
          EndDate: new Date("2024-06-15"),
          Status: "IN_PROGRESS",
          CreatorId: "admin-user-id",
          ManagerId: "manager-user-id"
        },
        {
          _id: "550e8400-e29b-41d4-a716-446655440001",
          Name: "Projet Mobile App",
          Description: "Application mobile cross-platform pour la gestion des tâches",
          StartDate: new Date("2024-02-01"),
          EndDate: null,
          Status: "PLANNING",
          CreatorId: "manager-user-id",
          ManagerId: "manager-user-id"
        }
      ];

      await db.collection('projects').insertMany(projects);
      console.log('✓ Projets créés');
    }

    // Créer des tâches de test
    const tasksCount = await db.collection('tasks').countDocuments();
    if (tasksCount === 0) {
      const tasks = [
        {
          _id: "660e8400-e29b-41d4-a716-446655440000",
          Title: "Conception de l'architecture",
          Description: "Définir l'architecture technique de l'application web",
          Priority: "HIGH",
          Status: "TERMINE",
          CreatedAt: new Date("2024-01-16"),
          DueDate: new Date("2024-01-30"),
          EstimatedHours: 16,
          RealHours: 14,
          ProjectId: "550e8400-e29b-41d4-a716-446655440000",
          AssignedUserId: "admin-user-id"
        },
        {
          _id: "660e8400-e29b-41d4-a716-446655440001",
          Title: "Développement de l'authentification",
          Description: "Implémenter le système d'authentification avec ASP.NET Identity",
          Priority: "HIGH",
          Status: "EN_COURS",
          CreatedAt: new Date("2024-01-20"),
          DueDate: new Date("2024-02-15"),
          EstimatedHours: 24,
          RealHours: null,
          ProjectId: "550e8400-e29b-41d4-a716-446655440000",
          AssignedUserId: "member-user-id"
        },
        {
          _id: "660e8400-e29b-41d4-a716-446655440002",
          Title: "Interface utilisateur Kanban",
          Description: "Créer l'interface Kanban pour la gestion des tâches",
          Priority: "MEDIUM",
          Status: "A_FAIRE",
          CreatedAt: new Date("2024-02-01"),
          DueDate: new Date("2024-03-01"),
          EstimatedHours: 32,
          RealHours: null,
          ProjectId: "550e8400-e29b-41d4-a716-446655440000",
          AssignedUserId: "member-user-id"
        },
        {
          _id: "660e8400-e29b-41d4-a716-446655440003",
          Title: "Spécifications fonctionnelles",
          Description: "Rédiger les spécifications détaillées de l'application mobile",
          Priority: "MEDIUM",
          Status: "EN_REVUE",
          CreatedAt: new Date("2024-02-05"),
          DueDate: new Date("2024-02-20"),
          EstimatedHours: 20,
          RealHours: 18,
          ProjectId: "550e8400-e29b-41d4-a716-446655440001",
          AssignedUserId: "manager-user-id"
        }
      ];

      await db.collection('tasks').insertMany(tasks);
      console.log('✓ Tâches créées');
    }

    // Créer des commentaires de test
    const commentsCount = await db.collection('comments').countDocuments();
    if (commentsCount === 0) {
      const comments = [
        {
          _id: "770e8400-e29b-41d4-a716-446655440000",
          Content: "L'architecture est maintenant finalisée. Bonne progression !",
          CreatedAt: new Date("2024-01-30"),
          TaskId: "660e8400-e29b-41d4-a716-446655440000",
          UserId: "admin-user-id"
        },
        {
          _id: "770e8400-e29b-41d4-a716-446655440001",
          Content: "J'ai commencé l'implémentation de l'authentification. Quelques questions sur la gestion des rôles.",
          CreatedAt: new Date("2024-02-10"),
          TaskId: "660e8400-e29b-41d4-a716-446655440001",
          UserId: "member-user-id"
        }
      ];

      await db.collection('comments').insertMany(comments);
      console.log('✓ Commentaires créés');
    }

    console.log('✓ Base de données MongoDB peuplée avec succès !');

    // Afficher un résumé
    const finalUsers = await db.collection('users').countDocuments();
    const finalProjects = await db.collection('projects').countDocuments();
    const finalTasks = await db.collection('tasks').countDocuments();
    const finalComments = await db.collection('comments').countDocuments();

    console.log(`📊 Résumé: ${finalUsers} utilisateurs, ${finalProjects} projets, ${finalTasks} tâches, ${finalComments} commentaires`);

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await client.close();
    console.log('✓ Connexion fermée');
  }
}

seedDatabase();