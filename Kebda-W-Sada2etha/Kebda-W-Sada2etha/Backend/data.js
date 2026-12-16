// The 24 dishes from the frontend, in one place.
// seed.js reads this file and fills the dishes collection with it.

const dishes = [
  {
    "slug": "kofta-sand",
    "name": "Kofta Sandwich",
    "category": "Sandwiches",
    "page": "sandwiches.html",
    "price": 60,
    "description": "Charcoal-grilled kofta in a soft roll with tahini, tomato and parsley.",
    "long": "Two skewers of charcoal-grilled kofta, slid hot into a soft roll with tahini, tomato and parsley. The kofta is minced fresh every morning with onion and parsley, then grilled to order so the fat runs into the bread.",
    "image": "images/dishes/kofta-sand.jpg",
    "calories": 460,
    "prep": 12,
    "serves": "1",
    "portion": "Large",
    "portionLabel": "Sandwich size",
    "rating": 4.8,
    "reviews": 214,
    "ingredients": [
      "Minced beef and lamb",
      "onion",
      "parsley",
      "roll",
      "tahini",
      "tomato",
      "cumin",
      "salt"
    ],
    "allergens": [
      "gluten",
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "sogok",
    "name": "Sodok Eskandarani",
    "category": "Sandwiches",
    "page": "sandwiches.html",
    "price": 65,
    "description": "Alexandrian sausage split and grilled with tomato and green pepper, in a soft roll with tahini.",
    "long": "The Alexandrian sausage, split down the middle and grilled until the skin blisters, then tossed with tomato, green pepper and onion in the pan. It goes into a soft roll with tahini while it is still spitting.",
    "image": "images/dishes/sogok.jpg",
    "calories": 600,
    "prep": 12,
    "serves": "1",
    "portion": "Large",
    "portionLabel": "Sandwich size",
    "rating": 4.7,
    "reviews": 168,
    "ingredients": [
      "Beef sausage",
      "tomato",
      "green pepper",
      "onion",
      "roll",
      "tahini",
      "cumin",
      "chilli"
    ],
    "allergens": [
      "gluten",
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "kebda-sand",
    "name": "Kebda Iskandrany",
    "category": "Sandwiches",
    "page": "sandwiches.html",
    "price": 45,
    "description": "The one we are named after: liver with green pepper, cumin and lemon.",
    "long": "The sandwich the shop is named after. Liver cut small, fried hard in a very hot pan with green pepper, garlic and cumin, then finished with lemon so it stays soft. It goes into baladi bread with tahini and pickles.",
    "image": "images/dishes/kebda-sand.jpg",
    "calories": 522,
    "prep": 10,
    "serves": "1",
    "portion": "Large",
    "portionLabel": "Sandwich size",
    "rating": 4.9,
    "reviews": 302,
    "ingredients": [
      "Beef liver",
      "green pepper",
      "garlic",
      "cumin",
      "lemon",
      "baladi bread",
      "tahini",
      "pickles"
    ],
    "allergens": [
      "gluten",
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "mokh-sand",
    "name": "Mokh Sandwich",
    "category": "Sandwiches",
    "page": "sandwiches.html",
    "price": 70,
    "description": "Crisp fried mokh in baladi bread with tahini and a squeeze of lemon.",
    "long": "Mokh, cleaned and boiled, then cut and fried in a light batter until the outside is crisp and the inside is soft. Baladi bread, tahini, lemon and a little parsley, nothing else.",
    "image": "images/dishes/mokh-sand.jpg",
    "calories": 450,
    "prep": 15,
    "serves": "1",
    "portion": "Large",
    "portionLabel": "Sandwich size",
    "rating": 4.6,
    "reviews": 97,
    "ingredients": [
      "Mokh (brain)",
      "flour",
      "egg",
      "baladi bread",
      "tahini",
      "lemon",
      "parsley",
      "salt"
    ],
    "allergens": [
      "gluten",
      "egg",
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "molokhia",
    "name": "Molokhia Bel Shah'a",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 95,
    "description": "Our signature molokhia with garlic and coriander, finished with shah'a ghee.",
    "long": "Our signature molokhia: fresh jute leaves cooked down with garlic and coriander in chicken stock, finished with shah'a ghee and served over vermicelli rice. The way it is made at home in Bahary, only hotter and greener.",
    "image": "images/dishes/molokhia.jpg",
    "calories": 380,
    "prep": 25,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Bowl size",
    "rating": 4.9,
    "reviews": 341,
    "ingredients": [
      "Fresh molokhia leaves",
      "garlic",
      "coriander",
      "ghee",
      "chicken stock",
      "rice",
      "vermicelli",
      "salt"
    ],
    "allergens": [
      "dairy",
      "gluten",
      "garlic"
    ]
  },
  {
    "slug": "mombar",
    "name": "Mombar",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 120,
    "description": "Rice-stuffed sausage casing, fried until golden, with rice on the side.",
    "long": "Mombar made in the shop: the casing washed for a full day, then stuffed with rice, garlic, herbs and spices and fried until the outside turns deep gold. Served with rice on the side and a bowl of tahini.",
    "image": "images/dishes/mombar.jpg",
    "calories": 520,
    "prep": 30,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.7,
    "reviews": 156,
    "ingredients": [
      "Mombar casing",
      "rice",
      "garlic",
      "parsley",
      "coriander",
      "cumin",
      "chilli",
      "ghee",
      "tahini"
    ],
    "allergens": [
      "garlic",
      "sesame"
    ]
  },
  {
    "slug": "kofta-mashweya",
    "name": "Kofta Mashweya",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 160,
    "description": "Half a kilo of charcoal-grilled kofta with grilled tomato and parsley.",
    "long": "Half a kilo of kofta, minced with onion and parsley and grilled over charcoal on the flat skewers. It comes off the fire juicy, with grilled tomato, onion, parsley and baladi bread.",
    "image": "images/dishes/kofta-mashweya.jpg",
    "calories": 1310,
    "prep": 30,
    "serves": "2-3",
    "portion": "Half kilo",
    "portionLabel": "Plate size",
    "rating": 4.8,
    "reviews": 188,
    "ingredients": [
      "Minced beef and lamb",
      "onion",
      "parsley",
      "cumin",
      "cinnamon",
      "grilled tomato",
      "baladi bread"
    ],
    "allergens": [
      "gluten",
      "garlic"
    ]
  },
  {
    "slug": "waraq-kawareh",
    "name": "Waraq Enab Bel Kawareh",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 180,
    "description": "Vine leaves rolled with rice and herbs, layered over slow-cooked trotters.",
    "long": "The long-cooked one: vine leaves rolled thin with rice, parsley and lemon, layered over kawareh cooked for hours with garlic and spices until the meat falls off the bone. A whole pot, portioned to order.",
    "image": "images/dishes/waraq-kawareh.jpg",
    "calories": 450,
    "prep": 35,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.8,
    "reviews": 122,
    "ingredients": [
      "Vine leaves",
      "rice",
      "parsley",
      "dill",
      "lemon",
      "kawareh (trotters)",
      "garlic",
      "stock",
      "ghee"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "waraq-enab",
    "name": "Waraq Enab",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 110,
    "description": "Vine leaves stuffed with rice, parsley and lemon, served warm.",
    "long": "Vine leaves rolled with rice, parsley, dill, onion and lemon, then cooked slowly in olive oil and stock. Served warm, with a little of the cooking liquid spooned over the top.",
    "image": "images/dishes/waraq-enab.jpg",
    "calories": 270,
    "prep": 25,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.6,
    "reviews": 141,
    "ingredients": [
      "Vine leaves",
      "rice",
      "parsley",
      "dill",
      "onion",
      "lemon",
      "olive oil",
      "garlic",
      "allspice"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "roz-meammar",
    "name": "Roz Meammar",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 75,
    "description": "Rice baked in the oven with ghee and a little cream until the top turns golden.",
    "long": "Rice cooked in stock, then baked in the oven with ghee and a spoon of cream until the top turns golden and crisp. It is the rice people ask for with the molokhia and the kawareh.",
    "image": "images/dishes/roz-meammar.jpg",
    "calories": 480,
    "prep": 25,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.7,
    "reviews": 96,
    "ingredients": [
      "Egyptian rice",
      "stock",
      "ghee",
      "cream",
      "salt",
      "black pepper"
    ],
    "allergens": [
      "dairy"
    ]
  },
  {
    "slug": "hawawshi",
    "name": "Hawawshi",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 130,
    "description": "Baladi bread stuffed with spiced minced meat and baked until the crust crackles.",
    "long": "Baladi bread stuffed with minced meat, onion, green pepper and a spice mix we grind here, then baked until the bread crackles and the meat inside is still juicy. Cut in four, served with tahini and pickles.",
    "image": "images/dishes/hawawshi.jpg",
    "calories": 490,
    "prep": 20,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.8,
    "reviews": 205,
    "ingredients": [
      "Baladi bread",
      "minced beef",
      "onion",
      "green pepper",
      "parsley",
      "spice mix",
      "tahini"
    ],
    "allergens": [
      "gluten",
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "bamia",
    "name": "Bamia Bel Lahma",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 100,
    "description": "Okra stewed with beef in tomato and garlic, the way it is made at home.",
    "long": "Baby okra stewed with cubes of beef in tomato, garlic and coriander until the sauce thickens around the okra. It comes with rice, and the sauce is the reason to order it.",
    "image": "images/dishes/bamia.jpg",
    "calories": 330,
    "prep": 30,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Plate size",
    "rating": 4.5,
    "reviews": 88,
    "ingredients": [
      "Baby okra",
      "beef",
      "tomato",
      "garlic",
      "coriander",
      "onion",
      "ghee",
      "rice"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "hamam",
    "name": "Hamam Mahshi",
    "category": "Main Plates",
    "page": "main-plates.html",
    "price": 220,
    "description": "Whole pigeon stuffed with rice and giblets, roasted until the skin crisps.",
    "long": "Whole pigeon, stuffed with rice, giblets, onion and spice, then roasted until the skin crisps and the rice inside has taken all the fat. One bird per portion, with the pan juices poured over.",
    "image": "images/dishes/hamam.jpg",
    "calories": 488,
    "prep": 35,
    "serves": "1",
    "portion": "One bird",
    "portionLabel": "Plate size",
    "rating": 4.9,
    "reviews": 74,
    "ingredients": [
      "Whole pigeon",
      "rice",
      "pigeon giblets",
      "onion",
      "freekeh",
      "ghee",
      "spice mix",
      "salt"
    ],
    "allergens": [
      "gluten",
      "garlic"
    ]
  },
  {
    "slug": "tahini",
    "name": "Tahini",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 25,
    "description": "Sesame paste whisked with lemon and garlic, finished with cumin and oil.",
    "long": "Sesame paste whisked with lemon, garlic and a little cold water until it turns pale and light, then finished with cumin and a spoon of oil on top. Made fresh every morning.",
    "image": "images/dishes/tahini.jpg",
    "calories": 280,
    "prep": 5,
    "serves": "1-2",
    "portion": "Small",
    "portionLabel": "Bowl size",
    "rating": 4.7,
    "reviews": 133,
    "ingredients": [
      "Sesame paste",
      "lemon",
      "garlic",
      "cumin",
      "salt",
      "water",
      "vegetable oil"
    ],
    "allergens": [
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "mutabbal",
    "name": "Baba Ghanoush",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 40,
    "description": "Smoky grilled aubergine with tahini, olive oil and parsley.",
    "long": "Aubergine grilled whole over the flame until the skin burns, then scooped out and mashed with tahini, lemon and garlic. Olive oil and parsley on top, and bread on the side.",
    "image": "images/dishes/mutabbal.jpg",
    "calories": 275,
    "prep": 10,
    "serves": "1-2",
    "portion": "Small",
    "portionLabel": "Bowl size",
    "rating": 4.6,
    "reviews": 91,
    "ingredients": [
      "Grilled aubergine",
      "tahini",
      "lemon",
      "garlic",
      "olive oil",
      "parsley",
      "salt"
    ],
    "allergens": [
      "sesame",
      "garlic"
    ]
  },
  {
    "slug": "pickles",
    "name": "Mixed Pickles",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 20,
    "description": "Turnip, cucumber and carrot, pickled in our kitchen with a little chilli.",
    "long": "Turnip, cucumber and carrot pickled in our own brine with vinegar, garlic and a little chilli. Crunchy, sour and cold, which is exactly what a hot sandwich needs next to it.",
    "image": "images/dishes/pickles.jpg",
    "calories": 25,
    "prep": 3,
    "serves": "1-2",
    "portion": "Small",
    "portionLabel": "Bowl size",
    "rating": 4.5,
    "reviews": 64,
    "ingredients": [
      "Turnip",
      "cucumber",
      "carrot",
      "vinegar",
      "garlic",
      "chilli",
      "salt",
      "water"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "salad",
    "name": "Baladi Salad",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 30,
    "description": "Tomato, cucumber and parsley with lemon, olive oil and no dressing to hide it.",
    "long": "Tomato, cucumber, onion and parsley chopped small and dressed with lemon, olive oil and cumin. No dressing to hide it, just the vegetables cut the moment you order.",
    "image": "images/dishes/salad.jpg",
    "calories": 70,
    "prep": 5,
    "serves": "1-2",
    "portion": "Small",
    "portionLabel": "Bowl size",
    "rating": 4.6,
    "reviews": 78,
    "ingredients": [
      "Tomato",
      "cucumber",
      "onion",
      "parsley",
      "lemon",
      "olive oil",
      "cumin",
      "salt"
    ],
    "allergens": []
  },
  {
    "slug": "eggplant",
    "name": "Betngan Mekhalel",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 45,
    "description": "Baby aubergine pickled in our kitchen with garlic, chilli and a little vinegar.",
    "long": "Baby aubergine boiled until soft, then packed into jars with garlic, chilli, vinegar and oil. It needs a few days in the jar, so what you get is made in batches, not to order.",
    "image": "images/dishes/eggplant.jpg",
    "calories": 90,
    "prep": 5,
    "serves": "1-2",
    "portion": "Small",
    "portionLabel": "Bowl size",
    "rating": 4.5,
    "reviews": 52,
    "ingredients": [
      "Baby aubergine",
      "garlic",
      "chilli",
      "vinegar",
      "vegetable oil",
      "salt",
      "cumin"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "chips",
    "name": "Crispy Chips",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 25,
    "description": "Thin potato chips fried to order and salted while they are still hot.",
    "long": "Potatoes cut thin, soaked, then fried twice so they stay crisp on the way to you. Salted the moment they come out of the oil, and packed with the top of the bag open so they do not steam.",
    "image": "images/dishes/chips.jpg",
    "calories": 640,
    "prep": 10,
    "serves": "1-2",
    "portion": "Large",
    "portionLabel": "Bag size",
    "rating": 4.7,
    "reviews": 119,
    "ingredients": [
      "Potatoes",
      "frying oil",
      "salt"
    ],
    "allergens": []
  },
  {
    "slug": "tamr",
    "name": "Whiskey Halal",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 25,
    "description": "The cold salad water from the kebab shops: vinegar, lemon, garlic, cumin and chilli in iced water, with tomato, onion and parsley. Served in a cup.",
    "long": "The cold salad water every kebab shop in Alexandria keeps in a jug: vinegar, lemon, garlic, cumin and chilli in iced water, with tomato, onion and parsley floating in it. No alcohol, despite the name. Served in a cup, very cold.",
    "image": "images/dishes/drink-tamr.jpg",
    "calories": 35,
    "prep": 5,
    "serves": "1",
    "portion": "Cup",
    "portionLabel": "Cup size",
    "rating": 4.8,
    "reviews": 87,
    "ingredients": [
      "Water",
      "ice",
      "vinegar",
      "lemon",
      "garlic",
      "cumin",
      "chilli",
      "tomato",
      "onion",
      "parsley",
      "salt"
    ],
    "allergens": [
      "garlic"
    ]
  },
  {
    "slug": "pepsi",
    "name": "Pepsi Can",
    "category": "Sides & Drinks",
    "page": "sides.html",
    "price": 20,
    "description": "A cold 330ml can, straight from the fridge.",
    "long": "A 330 ml can of Pepsi, kept in the fridge and sent in the cold bag with the food. Straight from the fridge, not from the shelf.",
    "image": "images/dishes/pepsi.jpg",
    "calories": 61,
    "prep": 1,
    "serves": "1",
    "portion": "330 ml",
    "portionLabel": "Can size",
    "rating": 4.4,
    "reviews": 41,
    "ingredients": [
      "Carbonated water",
      "sugar",
      "colour",
      "phosphoric acid",
      "flavourings",
      "caffeine"
    ],
    "allergens": []
  },
  {
    "slug": "roz-laban",
    "name": "Roz Bel Laban",
    "category": "Desserts",
    "page": "desserts.html",
    "price": 35,
    "description": "Rice pudding cooked slowly with milk, topped with pistachio and a burnt sugar crust.",
    "long": "Rice cooked slowly in milk until it turns thick and creamy, chilled in the bowl and finished with pistachio and a burnt sugar crust on top. Made every morning and kept cold until you order.",
    "image": "images/dishes/roz-bel-laban.jpg",
    "calories": 274,
    "prep": 10,
    "serves": "1",
    "portion": "One bowl",
    "portionLabel": "Bowl size",
    "rating": 4.8,
    "reviews": 176,
    "ingredients": [
      "Rice",
      "milk",
      "sugar",
      "cream",
      "pistachio",
      "vanilla"
    ],
    "allergens": [
      "dairy",
      "nuts"
    ]
  },
  {
    "slug": "om-ali",
    "name": "Om Ali",
    "category": "Desserts",
    "page": "desserts.html",
    "price": 55,
    "description": "Baked in a clay pot with milk, cream, nuts and raisins, straight from the oven.",
    "long": "Baked in a clay pot with milk, cream, nuts and raisins, and a layer of pastry on top that goes crisp under the grill. It comes out of the oven and goes straight into the delivery bag, still bubbling.",
    "image": "images/dishes/om-ali.jpg",
    "calories": 530,
    "prep": 15,
    "serves": "1-2",
    "portion": "One pot",
    "portionLabel": "Pot size",
    "rating": 4.9,
    "reviews": 233,
    "ingredients": [
      "Pastry",
      "milk",
      "cream",
      "sugar",
      "almonds",
      "pistachio",
      "raisins",
      "coconut",
      "cinnamon"
    ],
    "allergens": [
      "dairy",
      "nuts",
      "gluten"
    ]
  },
  {
    "slug": "basbousa",
    "name": "Basbousa",
    "category": "Desserts",
    "page": "desserts.html",
    "price": 40,
    "description": "Semolina cake soaked in syrup with an almond on every piece.",
    "long": "Semolina cake baked until golden, then soaked in lemon syrup while it is still hot so the syrup goes all the way through. An almond on every piece, and two pieces in the box.",
    "image": "images/dishes/basbousa.jpg",
    "calories": 220,
    "prep": 8,
    "serves": "1-2",
    "portion": "Two pieces",
    "portionLabel": "Portion",
    "rating": 4.7,
    "reviews": 128,
    "ingredients": [
      "Semolina",
      "yoghurt",
      "ghee",
      "sugar",
      "lemon",
      "almonds",
      "baking powder"
    ],
    "allergens": [
      "gluten",
      "dairy",
      "nuts"
    ]
  }
];

module.exports = dishes;
