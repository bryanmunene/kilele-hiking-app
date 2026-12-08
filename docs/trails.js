/* Public catalogue migrated from frontend/seed_database.py; no user records. Estimates need field verification. */
const TRAILS = [
  {
    "id": "elephant-hill",
    "name": "Elephant Hill",
    "location": "Aberdare National Park",
    "difficulty": "Hard",
    "distance": 15,
    "elevation": 800,
    "hours": 6,
    "description": "Challenging ascent through bamboo forests to moorland. Excellent views of Mount Kenya.",
    "type": "Out and Back",
    "season": "January-March, July-October",
    "image": "assets/elephant-hill.jpg"
  },
  {
    "id": "gatamaiyu-forest",
    "name": "Gatamaiyu Forest",
    "location": "Gatamaiyu, Kiambu County",
    "difficulty": "Moderate",
    "distance": 8,
    "elevation": 300,
    "hours": 3.5,
    "description": "Beautiful forest trail with streams and diverse flora. Popular for nature walks and bird watching.",
    "type": "Loop",
    "season": "Year-round",
    "image": "assets/gatamaiyu.jpg"
  },
  {
    "id": "kenze-gorges",
    "name": "Kenze Gorges",
    "location": "Muranga County",
    "difficulty": "Hard",
    "distance": 12,
    "elevation": 650,
    "hours": 5,
    "description": "Spectacular gorge walk with dramatic cliffs and waterfalls. Challenging terrain with rewarding views.",
    "type": "Out and Back",
    "season": "Dry season (January-March, July-October)",
    "image": "assets/kenze-gorges.jpg"
  },
  {
    "id": "kieni-forest-trail",
    "name": "Kieni Forest Trail",
    "location": "Kieni, Nyeri County",
    "difficulty": "Moderate",
    "distance": 10,
    "elevation": 400,
    "hours": 4,
    "description": "Serene forest walk through indigenous trees and bamboo. Great for wildlife spotting.",
    "type": "Loop",
    "season": "Year-round",
    "image": "assets/kieni-forest.jpg"
  },
  {
    "id": "table-top-mountain",
    "name": "Table Top Mountain",
    "location": "Nyandarua County",
    "difficulty": "Extreme",
    "distance": 18,
    "elevation": 1200,
    "hours": 8,
    "description": "Summit the distinctive flat-topped mountain with 360-degree views. A true mountaineering challenge.",
    "type": "Out and Back",
    "season": "Dry season (January-March, July-October)",
    "image": "assets/table-top-mountain.jpg"
  },
  {
    "id": "karirana-forest",
    "name": "Karirana Forest",
    "location": "Nyahururu, Laikipia County",
    "difficulty": "Easy",
    "distance": 6,
    "elevation": 150,
    "hours": 2.5,
    "description": "Gentle forest walk with beautiful scenery. Perfect for beginners and families.",
    "type": "Loop",
    "season": "Year-round",
    "image": "assets/karirana.jpg"
  },
  {
    "id": "eburru-hill",
    "name": "Eburru Hill",
    "location": "Naivasha, Nakuru County",
    "difficulty": "Moderate",
    "distance": 9,
    "elevation": 500,
    "hours": 4,
    "description": "Volcanic hill with fumaroles and hot springs. Unique geothermal features and stunning views of Lake Naivasha.",
    "type": "Out and Back",
    "season": "Year-round",
    "image": "assets/eburru-hill.jpg"
  }
];
/* Populate only with confirmed public information. */
const SITE = { whatsapp: '', email: '', events: [] };
