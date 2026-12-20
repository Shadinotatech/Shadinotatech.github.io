/* Ember & Rye — menu, option groups and opening hours (single source of truth).
   Fictional restaurant; portfolio demo by Shadinota Tech. */
(function (root) {
  'use strict';

  var CATEGORIES = [
    { id: 'starters', name: 'Starters', note: 'Small plates from the hearth, made for the middle of the table' },
    { id: 'pizza', name: 'Wood-Fired Pizza', note: '72-hour sourdough, baked at 900°F in about ninety seconds' },
    { id: 'mains', name: 'Mains', note: 'Cooked over post oak coals' },
    { id: 'desserts', name: 'Desserts', note: 'Something burnt, something cold' },
    { id: 'drinks', name: 'Drinks', note: 'House-made and zero-proof' }
  ];

  // Shared option groups. type: 'single' (radio, first choice is default) or 'multi' (checkboxes).
  var OPTION_GROUPS = {
    pizzaSize: { name: 'Size', type: 'single', choices: [
      { id: '11', label: '11-inch — feeds one', price: 0 },
      { id: '14', label: '14-inch — good for two', price: 5 }
    ] },
    pizzaCrust: { name: 'Crust', type: 'single', choices: [
      { id: 'sourdough', label: 'Classic sourdough', price: 0 },
      { id: 'rye', label: 'Seeded rye crust', price: 1 },
      { id: 'gf', label: 'Gluten-free crust', price: 3 }
    ] },
    pizzaExtras: { name: 'Extras', type: 'multi', choices: [
      { id: 'burrata', label: 'Whole burrata', price: 4.5 },
      { id: 'soppressata', label: 'Soppressata', price: 3 },
      { id: 'mushrooms', label: 'Roasted mushrooms', price: 2.5 },
      { id: 'hothoney', label: 'Hot honey drizzle', price: 1.5 },
      { id: 'chilioil', label: 'Calabrian chili oil', price: 1 }
    ] },
    breadExtras: { name: 'Add to the board', type: 'multi', choices: [
      { id: 'ricotta', label: 'Whipped ricotta & olive oil', price: 3 },
      { id: 'anchovy', label: 'Cantabrian anchovies', price: 4 }
    ] },
    steakTemp: { name: 'How would you like it?', type: 'single', choices: [
      { id: 'mr', label: 'Medium-rare (chef’s pick)', price: 0 },
      { id: 'rare', label: 'Rare', price: 0 },
      { id: 'med', label: 'Medium', price: 0 },
      { id: 'mw', label: 'Medium-well', price: 0 }
    ] },
    mainSides: { name: 'Add a side', type: 'multi', choices: [
      { id: 'fries', label: 'Rye-salt fries', price: 5 },
      { id: 'greens', label: 'Charred broccolini, lemon', price: 6 },
      { id: 'salad', label: 'Little gem salad', price: 6 }
    ] },
    pastaExtras: { name: 'Extras', type: 'multi', choices: [
      { id: 'burrata', label: 'Whole burrata', price: 4.5 },
      { id: 'sausage', label: 'Fennel sausage', price: 4 }
    ] },
    dessertExtras: { name: 'Make it better', type: 'multi', choices: [
      { id: 'icecream', label: 'Scoop of vanilla bean ice cream', price: 3 }
    ] },
    drinkSize: { name: 'Size', type: 'single', choices: [
      { id: 'reg', label: 'Regular — 12 oz', price: 0 },
      { id: 'lg', label: 'Large — 20 oz', price: 1.5 }
    ] },
    milk: { name: 'Cream', type: 'single', choices: [
      { id: 'honey', label: 'Burnt-honey cream', price: 0 },
      { id: 'oat', label: 'Oat milk', price: 0.75 },
      { id: 'black', label: 'No cream — black', price: 0 }
    ] }
  };

  // tags: V vegetarian, VG vegan, GF gluten-free, S spicy
  var MENU = [
    { id: 'olives', cat: 'starters', name: 'Ember-Roasted Olives', price: 7, tags: ['VG', 'GF'],
      desc: 'Castelvetrano and Kalamata olives warmed in the coals with orange peel, rosemary and a pinch of chili.',
      art: { kind: 'olives' } },
    { id: 'bread', cat: 'starters', name: 'Hearth Sourdough & Rye Butter', price: 8, tags: ['V'],
      desc: 'Thick slices off the morning loaf, blistered in the oven mouth, with cultured butter folded with toasted rye.',
      opts: ['breadExtras'], art: { kind: 'bread' } },
    { id: 'shishitos', cat: 'starters', name: 'Blistered Shishitos', price: 10, tags: ['VG', 'GF', 'S'],
      desc: 'Flash-charred peppers, smoked salt, lime and sesame. One in ten bites back.',
      art: { kind: 'shishitos' } },
    { id: 'carrots', cat: 'starters', name: 'Charred Carrots & Whipped Feta', price: 12, tags: ['V', 'GF'],
      desc: 'Coal-roasted heirloom carrots over whipped feta with hot honey and pistachio dukkah.',
      art: { kind: 'carrots' } },
    { id: 'croquettes', cat: 'starters', name: 'Smoked Brisket Croquettes', price: 13, tags: [],
      desc: 'Fourteen-hour brisket, potato and sharp cheddar, fried crisp. Pickled mustard seed aioli.',
      art: { kind: 'croquettes' } },

    { id: 'margherita', cat: 'pizza', name: 'Margherita', price: 16, tags: ['V'],
      desc: 'San Marzano tomato, fior di latte, basil, olive oil. The one we judge ourselves by.',
      opts: ['pizzaSize', 'pizzaCrust', 'pizzaExtras'],
      art: { kind: 'pizza', base: '#b9381e', top: ['mozz', 'basil', 'mozz', 'mozz', 'basil', 'mozz', 'basil', 'mozz', 'basil'] } },
    { id: 'hot-honey', cat: 'pizza', name: 'Hot Honey Soppressata', price: 19, tags: ['S'],
      desc: 'Spicy soppressata, tomato, mozzarella, Calabrian chili and a ribbon of smoked hot honey.',
      opts: ['pizzaSize', 'pizzaCrust', 'pizzaExtras'],
      art: { kind: 'pizza', base: '#b9381e', drizzle: true, top: ['sopp', 'mozz', 'sopp', 'sopp', 'mozz', 'sopp', 'sopp', 'mozz', 'sopp'] } },
    { id: 'brisket-pie', cat: 'pizza', name: 'Texas Brisket & Jalapeño', price: 21, tags: ['S'],
      desc: 'Post-oak brisket, pickled jalapeño, red onion, smoked provolone and a tomato-molasses base.',
      opts: ['pizzaSize', 'pizzaCrust', 'pizzaExtras'],
      art: { kind: 'pizza', base: '#8c2e1a', top: ['brisket', 'jalapeno', 'onion', 'brisket', 'mozz', 'jalapeno', 'onion', 'brisket', 'jalapeno'] } },
    { id: 'mushroom', cat: 'pizza', name: 'Wild Mushroom & Taleggio', price: 19, tags: ['V'],
      desc: 'Roasted maitake and cremini, taleggio, garlic cream, thyme and a little lemon zest.',
      opts: ['pizzaSize', 'pizzaCrust', 'pizzaExtras'],
      art: { kind: 'pizza', base: '#efe1bf', top: ['mushroom', 'taleggio', 'mushroom', 'pepita', 'mushroom', 'taleggio', 'mushroom', 'taleggio', 'pepita'] } },
    { id: 'garden', cat: 'pizza', name: 'Green Garden', price: 18, tags: ['VG'],
      desc: 'Pepita pesto, shaved zucchini, charred scallion, cashew mozzarella and basil.',
      opts: ['pizzaSize', 'pizzaCrust', 'pizzaExtras'],
      art: { kind: 'pizza', base: '#86a352', top: ['zucchini', 'mozz', 'basil', 'zucchini', 'pepita', 'zucchini', 'mozz', 'basil', 'zucchini'] } },

    { id: 'chicken', cat: 'mains', name: 'Half Ember Chicken', price: 24, tags: ['GF'],
      desc: 'Brined two days, roasted on the coals. Salsa verde, charred lemon, pan juices.',
      opts: ['mainSides'], art: { kind: 'chicken' } },
    { id: 'steak', cat: 'mains', name: 'Hanger Steak & Rye-Salt Fries', price: 32, tags: ['GF'],
      desc: 'Eight ounces of Texas hanger seared hard over oak, chimichurri, hand-cut fries.',
      opts: ['steakTemp', 'mainSides'], art: { kind: 'steak' } },
    { id: 'redfish', cat: 'mains', name: 'Cedar-Plank Gulf Redfish', price: 29, tags: ['GF'],
      desc: 'Roasted on a soaked cedar plank with brown butter, capers, dill and lemon.',
      opts: ['mainSides'], art: { kind: 'fish' } },
    { id: 'cauliflower', cat: 'mains', name: 'Coal-Roasted Cauliflower', price: 19, tags: ['VG', 'GF'],
      desc: 'A whole half-head, blackened at the edges, over tahini with pomegranate and pistachio.',
      opts: ['mainSides'], art: { kind: 'cauliflower' } },
    { id: 'rigatoni', cat: 'mains', name: 'Rye Rigatoni alla Vodka', price: 18, tags: ['V', 'S'],
      desc: 'House-extruded rye rigatoni, tomato-vodka cream, Calabrian chili, basil and parmesan.',
      opts: ['pastaExtras'], art: { kind: 'rigatoni' } },

    { id: 'cheesecake', cat: 'desserts', name: 'Burnt Basque Cheesecake', price: 10, tags: ['V', 'GF'],
      desc: 'Baked hot until the top goes almost black and the middle stays custard. Sherry caramel.',
      art: { kind: 'cheesecake' } },
    { id: 'cookie', cat: 'desserts', name: 'Skillet S’mores Cookie', price: 11, tags: ['V'],
      desc: 'Rye chocolate-chunk cookie baked to order in cast iron, torched marshmallow, sea salt.',
      opts: ['dessertExtras'], art: { kind: 'cookie' } },
    { id: 'sorbet', cat: 'desserts', name: 'Smoked Peach Sorbet', price: 7, tags: ['VG', 'GF'],
      desc: 'Hill Country peaches smoked over pecan shells, churned with lemon. Two scoops, mint.',
      art: { kind: 'sorbet' } },

    { id: 'lemonade', cat: 'drinks', name: 'Smoked Rosemary Lemonade', price: 6, tags: ['VG', 'GF'],
      desc: 'Fresh lemon, torched rosemary syrup, a pinch of smoked salt. Served over ice.',
      opts: ['drinkSize'], art: { kind: 'lemonade' } },
    { id: 'highball', cat: 'drinks', name: 'Zero-Proof Rye & Ginger', price: 9, tags: ['VG', 'GF'],
      desc: 'Non-alcoholic rye spirit, fiery ginger beer, orange peel, one large cube.',
      art: { kind: 'highball' } },
    { id: 'coldbrew', cat: 'drinks', name: 'Cold Brew & Burnt-Honey Cream', price: 6, tags: ['V', 'GF'],
      desc: 'Eighteen-hour cold brew from East Austin roasters under a float of burnt-honey cream.',
      opts: ['milk', 'drinkSize'], art: { kind: 'coldbrew' } },
    { id: 'sparkling', cat: 'drinks', name: 'Sparkling Mineral Water & Lime', price: 4, tags: ['VG', 'GF'],
      desc: 'Ice-cold, very bubbly, with a wedge of lime.',
      art: { kind: 'sparkling' } }
  ];

  // Opening hours in minutes after midnight, indexed by JS weekday (0 = Sunday). null = closed.
  var HOURS = [
    { o: 600, c: 1260 },  // Sun 10:00–21:00
    null,                 // Mon closed
    { o: 690, c: 1320 },  // Tue 11:30–22:00
    { o: 690, c: 1320 },  // Wed
    { o: 690, c: 1320 },  // Thu
    { o: 690, c: 1380 },  // Fri 11:30–23:00
    { o: 600, c: 1380 }   // Sat 10:00–23:00
  ];

  var TAGS = {
    V: { label: 'V', name: 'Vegetarian' },
    VG: { label: 'VG', name: 'Vegan' },
    GF: { label: 'GF', name: 'Gluten-free' },
    S: { label: 'Spicy', name: 'Spicy' }
  };

  var api = { CATEGORIES: CATEGORIES, OPTION_GROUPS: OPTION_GROUPS, MENU: MENU, HOURS: HOURS, TAGS: TAGS };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.ER_DATA = api;
})(typeof window !== 'undefined' ? window : globalThis);
