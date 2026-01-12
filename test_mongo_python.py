import socket
import json
import sys

def test_mongodb():
    print("=== TEST MONGODB ===")
    
    # Test 1: Port ouvert
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(2)
        result = sock.connect_ex(('localhost', 27017))
        if result == 0:
            print("✅ Port 27017 ouvert")
        else:
            print("❌ Port 27017 fermé")
            return
        sock.close()
    except Exception as e:
        print(f"❌ Erreur socket: {e}")
        return
    
    # Test 2: Essayer d'importer pymongo
    try:
        from pymongo import MongoClient
        print("✅ pymongo disponible")
        
        # Test 3: Se connecter
        client = MongoClient('localhost', 27017, serverSelectionTimeoutMS=2000)
        
        # Lister les bases
        databases = client.list_database_names()
        print(f"\n📊 Bases de données ({len(databases)}):")
        for db in sorted(databases):
            print(f"   - {db}")
        
        # Vérifier Taskmanager.db
        if 'Taskmanager.db' in databases:
            print(f"\n✅ Taskmanager.db TROUVÉE!")
            db = client['Taskmanager.db']
            collections = db.list_collection_names()
            if collections:
                print(f"   Collections ({len(collections)}):")
                for col in collections:
                    print(f"     • {col}")
            else:
                print("   ℹ️ Base vide - aucune collection")
        else:
            print(f"\n❌ Taskmanager.db NON TROUVÉE")
            print("   Votre projet utilise peut-être une autre base")
            
        client.close()
        
    except ImportError:
        print("❌ pymongo non installé")
        print("   Installez avec: pip install pymongo")
    except Exception as e:
        print(f"❌ Erreur connexion: {e}")

if __name__ == "__main__":
    test_mongodb()
