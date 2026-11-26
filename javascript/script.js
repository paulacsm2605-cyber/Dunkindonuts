'use strict';

const asset = (file) => `../assets/imagenes/${file}`;
const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
const priceFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency', currency: 'MXN', maximumFractionDigits: 0,
});
const money = (amount) => priceFormatter.format(amount);
const cartStorageKey = 'dunkin-pokemon-demo-cart-v1';
const maxQuantity = 99;

// Source dimensions and visible bounds as percentages of each original photo.
const photoBounds = {
  'classic-image44.png': [225, 225, 6, 16, 96, 82],
  'classic-image45.png': [400, 400, 6, 16, 92, 84],
  'classic-image46.png': [600, 600, 7, 17, 93, 86],
  'classic-image50.png': [360, 360, 3, 8, 97, 87],
  'classic-image61.png': [400, 400, 10, 11, 92, 89],
  'classic-image62.png': [1290, 1081, 4, 9, 94, 90],
  'classic-image63.png': [549, 558, 0, 9, 99, 89],
  'classic-image64.png': [920, 720, 9, 7, 91, 93],
  'premium-image48.png': [1080, 1350, 17, 31, 83, 77],
  'premium-image49.png': [360, 360, 4, 8, 97, 89],
  'premium-image51.png': [306, 263, 3, 7, 91, 91],
  'premium-image56.png': [920, 500, 19, 9, 81, 86],
  'premium-image57.png': [480, 360, 3, 10, 96, 87],
  'premium-image60.png': [736, 617, 6, 9, 94, 86],
  'munchkins-image65.png': [255, 208, 12, 4, 91, 94],
  'munchkins-image66.png': [295, 213, 16, 6, 85, 94],
  'munchkins-image67.png': [250, 187, 14, 2, 92, 96],
  'munchkins-image68.png': [258, 207, 7, 4, 88, 96],
  'box-image47.png': [600, 600, 7, 17, 93, 86],
  'delivery-image54.png': [920, 500, 19, 14, 81, 87],
  'box-o-joe.png': [700, 700, 12, 16, 88, 91],
  'coffee-image25.png': [463, 606, 19, 2, 81, 95],
  'coffee-image26.png': [1200, 1600, 19, 17, 81, 95],
  'coffee-image27.png': [1200, 1600, 19, 17, 81, 95],
  'coffee-image31.png': [400, 400, 16, 0, 72, 100],
  'coffee-image32.png': [570, 570, 20, 5, 79, 94],
  'coffee-image33.png': [570, 570, 21, 7, 79, 93],
  'coffee-image34.png': [400, 320, 27, 5, 72, 95],
  'coffee-image35.png': [800, 866, 21, 9, 76, 90],
  'bebida-sodas.png': [1312, 1199, 4, 6, 96, 95],
  'bebida-iced-green-tea.png': [1254, 1254, 24, 8, 75, 95],
  'bebida-refresher-strawberry.png': [1042, 1509, 12, 6, 88, 93],
  'bebida-iced-bubble.png': [1254, 1254, 14, 13, 89, 96],
  'bebida-frape-mango.png': [1254, 1254, 24, 9, 74, 91],
  'bebida-te.png': [1199, 1312, 23, 10, 77, 90],
  'bebida-lemonade.png': [1086, 1448, 21, 19, 79, 93],
  'bebida-frape-frutos-rojos.png': [1254, 1254, 22, 6, 78, 97],
  'bebida-frape-caramelo.png': [1086, 1448, 21, 6, 80, 96],
};

function simple(id, name, price, image, description) {
  return { id, name, image, description, options: [{ price }] };
}

const drinkSizes = ['Chico', 'Mediano', 'Grande'];
const drinkFamilies = [
  ['latte', 'Latte'],
  ['frape-latte', 'Frapé Latte'],
  ['frape-cold-brew', 'Frapé Cold Brew'],
  ['iced-bubble', 'Iced Bubble'],
  ['dunkin-sodas', 'Dunkin’ Sodas'],
];
const milkTypes = ['Entera', 'Deslactosada', 'De avena'];

function sizes(id, name, prices, image, temperatures, hasMilk = false) {
  return {
    id, name, image, optionLabel: 'Tamaño', temperatures, hasMilk,
    options: drinkSizes.map((label, index) => ({ label, price: prices[index] })),
  };
}

const boxTypes = [
  { label: 'Glaseadas', group: 'clasicas', only: 'glaseada' },
  { label: 'Clásicas', group: 'clasicas' },
  { label: 'Premium', group: 'premium' },
  { label: 'Select', group: 'select' },
];

function box(id, name, prices, image, boxSize) {
  return {
    id, name, image, boxSize, optionLabel: 'Tipo de dona',
    options: boxTypes.map((type, index) => ({ ...type, price: prices[index] })),
  };
}

function munchkin(id, name, image) {
  return {
    id, name, image, optionLabel: 'Presentación',
    options: ['Individual', '3 piezas', 'Caja de 10', 'Caja de 20'].map((label, index) => ({ label, price: [10, 25, 69, 125][index] })),
  };
}

const campaign = [
  { id: 'jigglypuff', name: 'Jigglypuff', slide: 'home-image21.png', image: 'premium-objeto4.png' },
  { id: 'snorlax', name: 'Snorlax', slide: 'home-image25.png', image: 'premium-objeto2.png' },
  { id: 'pikachu', name: 'Pikachu', slide: 'home-image18.png', image: 'premium-objeto3.png', description: 'Dona sabor chocolate blanco con relleno de Nutella.' },
  { id: 'squirtle', name: 'Squirtle', slide: 'home-image22.png', image: 'premium-objeto.png' },
  { id: 'charmander', name: 'Charmander', slide: 'home-image23.png', image: 'premium-objeto1.png' },
];

const donuts = [
  { id: 'select', title: 'Select', products: [2, 3, 4, 0, 1].map((index) => {
    const item = campaign[index];
    return simple(item.id, `Dona ${item.name}`, 45, item.image, item.description);
  }) },
  { id: 'premium', title: 'Premium', products: [
    simple('oreo', 'Oreo Dona', 39, 'premium-image60.png'),
    simple('jelly', 'Jelly', 39, 'premium-image49.png'),
    simple('mr-happy', 'Mr. Happy', 39, 'premium-image48.png'),
    simple('bavarian', 'Bavarian', 39, 'premium-image57.png'),
    simple('brownie', 'Chocolate Brownie', 39, 'premium-image51.png'),
    simple('boston', 'Boston Kreme', 39, 'premium-image56.png'),
  ] },
  { id: 'clasicas', title: 'Clásicas', products: [
    simple('chocolate-rainbow', 'Chocolate Rainbow', 29, 'classic-image44.png'),
    simple('fresa-rainbow', 'Fresa Rainbow', 35, 'classic-image45.png'),
    simple('vainilla-rainbow', 'Vainilla Rainbow', 35, 'classic-image62.png'),
    simple('maple', 'Maple Dona', 35, 'classic-image50.png'),
    simple('glaseada', 'Glaseada', 29, 'classic-image46.png'),
    simple('chocolate-glazed', 'Chocolate Glazed', 35, 'classic-image61.png'),
    simple('chocolate-frosted', 'Chocolate Frosted', 35, 'classic-image63.png'),
    simple('old-fashion', 'Old Fashion', 35, 'classic-image64.png'),
  ] },
  { id: 'munchkins', title: 'Munchkins', orange: true, products: [
    munchkin('munchkin-glaseada', 'Munchkins Glaseada', 'munchkins-image65.png'),
    munchkin('munchkin-chocolate', 'Munchkins Chocolate', 'munchkins-image66.png'),
    munchkin('munchkin-blueberry', 'Munchkins Blueberry', 'munchkins-image67.png'),
    munchkin('munchkin-frosty', 'Munchkins Frosty', 'munchkins-image68.png'),
  ] },
  { id: 'box', title: 'Box Donas', orange: true, products: [
    box('box-1', '1 dona', [29, 35, 39, 45], 'box-image47.png', 1),
    box('box-3', '3 donas', [79, 95, 105, 119], 'box-image55.png', 3),
    box('box-6', '6 donas', [149, 175, 119, 225], 'delivery-image54.png', 6),
    box('box-12', '12 donas', [249, 299, 349, 399], 'box-image53.png', 12),
  ] },
];

const donutBoxTiers = new Map();
const mixedBoxDonuts = boxTypes.map(({ group, only }, tier) => {
  const available = donuts.find((section) => section.id === group).products.filter(({ id }) =>
    (!only || id === only) && !donutBoxTiers.has(id));
  for (const { id } of available) donutBoxTiers.set(id, tier);
  return available;
});

const bothTemperatures = ['Caliente', 'Frío'];
const boxOJoe = {
  ...simple('box-o-joe', 'Box O’ Joe', 225, 'box-o-joe.png'),
  capacity: '3.5 litros',
};
const coffee = [
  sizes('latte-caramelo', 'Latte Caramelo', [55, 65, 75], 'coffee-image33.png', bothTemperatures, true),
  sizes('latte-vainilla', 'Latte Vainilla', [55, 65, 75], 'coffee-image33.png', bothTemperatures, true),
  sizes('latte-sugar-free', 'Latte Vainilla Sugar Free', [59, 69, 79], 'coffee-image33.png', bothTemperatures, true),
  sizes('caramel-macchiato', 'Caramel Macchiato', [69, 79, 85], 'coffee-image31.png', bothTemperatures, true),
  sizes('mocha', 'Mocha', [69, 79, 85], 'coffee-image25.png', bothTemperatures, true),
  sizes('americano', 'Café Americano', [29, 39, 45], 'coffee-image32.png', bothTemperatures),
  sizes('espresso', 'Espresso Americano', [39, 49, 55], 'coffee-image32.png', bothTemperatures),
  sizes('decaf', 'Decaf', [39, 49, 55], 'coffee-image32.png', bothTemperatures),
];

const drinksWithoutCoffee = [
  sizes('matcha', 'Matcha Latte', [59, 69, 79], 'coffee-image26.png', bothTemperatures, true),
  sizes('chai', 'Chai Latte', [59, 69, 79], 'coffee-image33.png', bothTemperatures, true),
  sizes('chocolate', 'Chocolate', [59, 69, 79], 'coffee-image32.png', bothTemperatures, true),
  sizes('te', 'Té', [39, 49, 59], 'bebida-te.png', bothTemperatures),
];

const coldOnly = ['Frío'];
const frappeCoffeePrices = [69, 79, 89];
const frappeCreamPrices = [74, 84, 94];
const coldBrewPrices = [62, 72, 79];
const frappesWithCoffee = [
  sizes('frape-latte-caramelo', 'Frapé Latte Caramelo', frappeCoffeePrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-latte-vainilla', 'Frapé Latte Vainilla', frappeCoffeePrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-latte-sugar-free', 'Frapé Latte Vainilla Sugar Free', frappeCoffeePrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-macchiato', 'Frapé Caramel Macchiato', frappeCoffeePrices, 'coffee-image31.png', coldOnly, true),
  sizes('frape-mocha', 'Frapé Mocha', frappeCoffeePrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-cold-brew-caramelo', 'Frapé Cold Brew Caramelo', coldBrewPrices, 'coffee-image25.png', coldOnly),
  sizes('frape-cold-brew-vainilla', 'Frapé Cold Brew Vainilla', coldBrewPrices, 'coffee-image25.png', coldOnly),
  sizes('frape-cold-brew-sugar-free', 'Frapé Cold Brew Vainilla Sugar Free', [67, 77, 84], 'coffee-image25.png', coldOnly),
];

const frappesWithoutCoffee = [
  sizes('frape-matcha', 'Frapé Matcha Latte', frappeCreamPrices, 'coffee-image26.png', coldOnly, true),
  sizes('frape-chai', 'Frapé Chai Latte', frappeCreamPrices, 'coffee-image33.png', coldOnly, true),
  sizes('frape-chocolate', 'Frapé Chocolate', frappeCreamPrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-cookies-cream', 'Frapé Cookies & Cream', frappeCreamPrices, 'coffee-image25.png', coldOnly, true),
  sizes('frape-caramelo', 'Frapé Caramelo', frappeCreamPrices, 'bebida-frape-caramelo.png', coldOnly, true),
  sizes('frape-fresa', 'Frapé Fresa', [65, 75, 85], 'coffee-image27.png', coldOnly),
  sizes('frape-mango', 'Frapé Mango', [65, 75, 85], 'bebida-frape-mango.png', coldOnly),
  sizes('frape-frutos-rojos', 'Frapé Frutos Rojos', [65, 75, 85], 'bebida-frape-frutos-rojos.png', coldOnly),
];

const icedBubble = sizes('iced-bubble', 'Iced Bubble', [65, 75, 81], 'bebida-iced-bubble.png', coldOnly);
const dunkinSodas = sizes('dunkin-sodas', 'Dunkin’ Sodas', [65, 75, 81], 'bebida-sodas.png', coldOnly);

function flavoredDrinks(product, flavors) {
  return flavors.map(([id, label]) => ({ ...product, id: `${product.id}-${id}`, name: `${product.name} ${label}` }));
}

const icedDrinks = [
  sizes('refresher-strawberry', 'Refresher Strawberry Dragon Fruit', [59, 69, 79], 'bebida-refresher-strawberry.png', coldOnly),
  sizes('refresher-mango', 'Refresher Mango Pineapple', [59, 69, 79], 'coffee-image34.png', coldOnly),
  sizes('iced-green-tea', 'Iced Green Tea', [34, 39, 45], 'bebida-iced-green-tea.png', coldOnly),
  sizes('lemonade', 'Lemonade', [59, 69, 79], 'bebida-lemonade.png', coldOnly),
  ...flavoredDrinks(icedBubble, [['mora-azul', 'Mora azul'], ['mango', 'Mango']]),
  ...flavoredDrinks(dunkinSodas, [['mandarina', 'Mandarina'], ['fresa', 'Fresa'], ['manzana', 'Manzana']]),
];

const drinkMenus = new Map([
  ['cafe', [
    ['regular', coffee],
    ['frape', frappesWithCoffee],
  ]],
  ['bebidas', [
    ['regular', drinksWithoutCoffee],
    ['frias', icedDrinks],
    ['frape', frappesWithoutCoffee],
  ]],
]);
const preparationLabels = { regular: 'Clásica', frias: 'Fría', frape: 'Frapé' };
const drinkGroups = new Map([...drinkMenus].map(([category, preparations]) => [category, groupDrinks(preparations)]));
const drinkGroupByProduct = new Map();
for (const groups of drinkGroups.values()) {
  for (const group of groups) {
    drinkGroupByProduct.set(group.id, group);
    for (const variants of group.variants.values()) {
      for (const { product } of variants) drinkGroupByProduct.set(product.id, group);
    }
  }
}
const legacyMenuRoutes = new Map([
  ['menu/frape', 'menu/cafe'],
  ['menu/cafe/con-cafe', 'menu/cafe'],
  ['menu/cafe/sin-cafe', 'menu/bebidas'],
  ['menu/cafe/regular', 'menu/cafe'],
  ['menu/cafe/frape', 'menu/cafe'],
  ['menu/bebidas/regular', 'menu/bebidas'],
  ['menu/bebidas/frias', 'menu/bebidas'],
  ['menu/bebidas/frape', 'menu/bebidas'],
]);

const snacks = [
  { id: 'combo-2', name: 'Combo 2', item: 'Sándwich', description: 'Queso, panela, jamón y espinaca. Incluye 6 hash browns y bebida chica.', image: 'snacks-image76.png', price: 99 },
  { id: 'combo-1', name: 'Combo 1', item: 'D-Kin', description: 'Huevo, tocino, salchicha y queso. Incluye 6 hash browns y bebida chica.', image: 'snacks-image75.png', price: 119 },
].map((item) => ({
  ...item, optionLabel: 'Bebida chica',
  options: ['Café americano', 'Iced Green Tea'].map((label) => ({ label, price: item.price })),
}));

const products = new Map([
  ...donuts.flatMap((section) => section.products),
  ...[...drinkMenus.values()].flat().flatMap(([, drinks]) => drinks),
  // Keep earlier cart entries that were added before these drinks had flavors.
  icedBubble, dunkinSodas,
  boxOJoe,
  ...snacks,
].map((product) => [product.id, product]));
const coffeeIds = new Set([...coffee, ...frappesWithCoffee].map(({ id }) => id));
const suggestedPairings = {
  boxOJoe: { title: 'Para compartir con tu Box O’ Joe', ids: ['box-6', 'box-12', 'munchkin-glaseada'] },
  coffee: { title: 'Para acompañar tu café', ids: ['glaseada', 'boston', 'combo-2', 'old-fashion'] },
  milk: { title: 'Para acompañar tu bebida con leche', ids: ['chocolate-rainbow', 'oreo', 'fresa-rainbow', 'maple'] },
  general: { title: 'Sugerencias para llevar', ids: ['americano', 'iced-green-tea', 'chocolate-rainbow', 'box-3'] },
};
const pages = new Map([...document.querySelectorAll('.page')].map((page) => [page.id, page]));
const navigation = document.querySelector('#navigation');
const navToggle = document.querySelector('.nav-toggle');
const productDialog = document.querySelector('#product-dialog');
const productContent = document.querySelector('#product-content');
const checkout = document.querySelector('#checkout-dialog');
const checkoutDetails = document.querySelector('#checkout-details');
const checkoutDetailsForm = document.querySelector('#checkout-details-form');
const review = document.querySelector('#checkout-review');
const success = document.querySelector('#checkout-success');
const infoDialog = document.querySelector('#info-dialog');
const cartItems = document.querySelector('#cart-items');
const cartSuggestions = document.querySelector('#cart-suggestions');
const cartSuggestionsTitle = document.querySelector('#cart-suggestions-title');
const cartSuggestionsList = document.querySelector('#cart-suggestions-list');
const catalog = document.querySelector('#catalog');
const cartStatus = document.querySelector('#cart-status');
const floatingCart = document.querySelector('#floating-cart');
const cartBadge = floatingCart.querySelector('.cart-count');
const carousel = document.querySelector('.carousel');
const carouselTrack = document.querySelector('.carousel-track');
const motionPreference = window.matchMedia?.('(prefers-reduced-motion: no-preference)');
const cardViewer = document.querySelector('#pokemon-viewer');
const cardStage = cardViewer.querySelector('.pokemon-card-stage');
const viewingCard = document.querySelector('#pokemon-card');
const cardTurntable = viewingCard.querySelector('.pokemon-card-turn');
const cardFront = document.querySelector('#pokemon-card-front');
const caption = document.querySelector('#campaign-caption');
const previousSlide = document.querySelector('#previous-slide');
const nextSlide = document.querySelector('#next-slide');
const dots = document.querySelector('#carousel-dots');

let currentSlide = 2;
let lastRoute = null;
let cart = readCart();
let statusTimer;
let pointerStart;
let didSwipe = false;
let cardPointerFrame = 0;
let viewerDrag = null;
let restingTurn = 0;
let ignoreCardClick = false;

function boxDonutOptions(product, option) {
  const { group, only } = product.options[option];
  const available = donuts.find((section) => section.id === group).products;
  return only ? available.filter((donut) => donut.id === only) : available;
}

function mixedBoxPriceOption(product, selected) {
  return selected.reduce((highest, id) => {
    const tier = donutBoxTiers.get(id);
    const price = product.options[tier].price;
    const highestPrice = product.options[highest]?.price ?? -Infinity;
    return price > highestPrice || (price === highestPrice && tier > highest) ? tier : highest;
  }, -1);
}

function donutQuantities(selected) {
  const counts = new Map();
  for (const id of selected) counts.set(id, (counts.get(id) ?? 0) + 1);
  return counts;
}

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(cartStorageKey));
    if (!Array.isArray(stored)) return [];
    const valid = [];
    for (const entry of stored) {
      const product = products.get(entry?.id);
      if (!product || !Number.isInteger(entry.option) || !product.options[entry.option]) continue;
      if (!Number.isInteger(entry.temperature) || entry.temperature < 0 || entry.temperature >= (product.temperatures?.length ?? 1)) continue;
      if (!Number.isInteger(entry.quantity) || entry.quantity < 1) continue;
      const line = { id: entry.id, option: entry.option, temperature: entry.temperature, quantity: Math.min(entry.quantity, maxQuantity) };
      if (product.hasMilk && Number.isInteger(entry.milk) && entry.milk > 0 && entry.milk < milkTypes.length) line.milk = entry.milk;
      if (product.boxSize && Array.isArray(entry.donuts) && entry.donuts.length === product.boxSize) {
        const available = product.boxSize > 1 ? donutBoxTiers : new Set(boxDonutOptions(product, entry.option).map(({ id }) => id));
        if (entry.donuts.every((id) => available.has(id))) {
          line.donuts = [...entry.donuts].sort();
          if (product.boxSize > 1) line.option = mixedBoxPriceOption(product, line.donuts);
        }
      }
      const duplicate = valid.find((record) => lineKey(record) === lineKey(line));
      if (duplicate) duplicate.quantity = Math.min(duplicate.quantity + line.quantity, maxQuantity);
      else valid.push(line);
    }
    return valid;
  } catch {
    return [];
  }
}

function persistCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch {
    // The in-memory cart still works when storage is unavailable.
  }
}

function lineKey(line) {
  const key = `${line.id}/${line.option}/${line.temperature}${line.milk ? `/leche-${line.milk}` : ''}`;
  return line.donuts ? `${key}/${line.donuts.join(',')}` : key;
}

function describeLine(line) {
  const product = products.get(line.id);
  const option = product.options[line.option];
  const temperature = product.temperatures?.[line.temperature];
  const milk = product.hasMilk ? `Leche ${milkTypes[line.milk ?? 0].toLowerCase()}` : '';
  const variant = [option.label ?? product.capacity, temperature, milk].filter(Boolean).join(' · ');
  const boxContents = line.donuts ? [...donutQuantities(line.donuts)].map(([id, quantity]) => `${quantity} × ${products.get(id).name}`).join(', ') : '';
  return { product, variant, boxContents, unit: option.price, total: option.price * line.quantity };
}

function getTotal() {
  return cart.reduce((total, line) => total + describeLine(line).total, 0);
}

function announce(message) {
  clearTimeout(statusTimer);
  cartStatus.textContent = message;
  statusTimer = setTimeout(() => { cartStatus.textContent = ''; }, 2700);
}

function renderCartSuggestions() {
  const idsInCart = new Set(cart.map(({ id }) => id));
  const hasCoffee = cart.some(({ id }) => coffeeIds.has(id));
  const hasMilkDrink = cart.some(({ id }) => !coffeeIds.has(id) && products.get(id).hasMilk);
  let { title, ids } = suggestedPairings.general;
  if (idsInCart.has(boxOJoe.id)) ({ title, ids } = suggestedPairings.boxOJoe);
  else if (hasCoffee && hasMilkDrink) {
    title = 'Para acompañar tus bebidas';
    ids = [...suggestedPairings.coffee.ids.slice(0, 2), ...suggestedPairings.milk.ids, ...suggestedPairings.coffee.ids.slice(2)];
  } else if (hasCoffee) ({ title, ids } = suggestedPairings.coffee);
  else if (hasMilkDrink) ({ title, ids } = suggestedPairings.milk);

  const suggestions = ids.filter((id) => !idsInCart.has(id)).slice(0, 3);
  cartSuggestions.hidden = idsInCart.size === 0 || suggestions.length === 0;
  cartSuggestionsTitle.textContent = title;
  cartSuggestionsList.innerHTML = cartSuggestions.hidden ? '' : suggestions.map((id) => {
    const product = products.get(id);
    return `<li><button class="cart-suggestion" type="button" data-product="${id}">
      ${product.temperatures ? '' : photo(product, 'cart-suggestion-photo')}
      <span class="cart-suggestion-name">${product.name}<span class="product-price">${productPrice(product)}</span></span>
      <span class="cart-suggestion-add" aria-hidden="true">+</span>
    </button></li>`;
  }).join('');
}

function renderCart(focusKey, focusAction) {
  const count = cart.reduce((total, line) => total + line.quantity, 0);
  floatingCart.hidden = count === 0;
  floatingCart.setAttribute('aria-label', count ? `Carrito, ${count} ${count === 1 ? 'producto' : 'productos'}` : 'Carrito vacío');
  cartBadge.textContent = count;
  document.querySelector('#empty-cart').hidden = count !== 0;
  document.querySelector('#cart-filled').hidden = count === 0;
  cartItems.innerHTML = cart.map((line) => {
    const { product, variant, boxContents, total } = describeLine(line);
    const canEdit = product.options.length > 1 || (product.temperatures?.length ?? 0) > 1;
    const showPhoto = product.image && !product.temperatures;
    return `<li class="cart-item${showPhoto ? '' : ' no-photo'}" data-line="${lineKey(line)}">
      ${showPhoto ? `<img class="cart-photo" src="${asset(product.image)}" alt="">` : ''}
      <div><h2>${product.name}</h2>${variant ? `<p class="cart-option">${variant}${canEdit ? ` <button class="edit-option" type="button" data-action="edit" aria-label="Editar opciones de ${product.name}"><img src="${asset('delivery-expandmore.svg')}" alt=""></button>` : ''}</p>` : ''}
      ${boxContents ? `<p class="cart-option">${boxContents}</p>` : ''}
      <strong>${money(total)}</strong></div>
      <div class="cart-item-actions">
        <img class="cart-check" src="${asset('delivery-checkcircle.svg')}" alt="">
        <div class="quantity" aria-label="Cantidad de ${product.name}">
          <button type="button" data-action="minus" aria-label="Quitar una unidad de ${product.name}">−</button>
          <span aria-label="${line.quantity} unidades">${line.quantity}</span>
          <button type="button" data-action="plus" aria-label="Agregar una unidad de ${product.name}"${line.quantity === maxQuantity ? ' disabled' : ''}>+</button>
        </div>
        <button class="remove-item" type="button" data-action="remove" aria-label="Eliminar ${product.name}">Eliminar</button>
      </div>
    </li>`;
  }).join('');
  document.querySelector('#cart-subtotal').textContent = money(getTotal());
  document.querySelector('#cart-shipping').textContent = money(0);
  document.querySelector('#cart-total').textContent = `${money(getTotal())} MXN`;
  renderCartSuggestions();

  if (focusKey) {
    const item = [...cartItems.children].find((element) => element.dataset.line === focusKey);
    const target = item?.querySelector(`[data-action="${focusAction}"]:not(:disabled)`)
      ?? item?.querySelector('[data-action="minus"]')
      ?? cartItems.querySelector('[data-action="minus"]')
      ?? document.querySelector('#empty-cart .button');
    target.focus({ preventScroll: true });
  }
}

function updateCart(focusKey, focusAction) {
  persistCart();
  renderCart(focusKey, focusAction);
}

function photo(product, className) {
  return product.image ? `<img class="${className}" src="${asset(product.image)}" alt="" loading="lazy">` : '';
}

function framedPhoto(product, className) {
  if (!product.image) return '';
  const image = photo(product, className);
  const bounds = photoBounds[product.image];
  const frame = `photo-frame ${className}-frame`;
  if (!bounds) return `<span class="${frame}">${image}</span>`;

  const [width, height, left, top, right, bottom] = bounds;
  const cropWidth = right - left;
  const cropHeight = bottom - top;
  const ratio = (width * cropWidth) / (height * cropHeight);
  const cropStyle = `--crop-ratio:${ratio};--image-width:${10000 / cropWidth}%;--image-height:${10000 / cropHeight}%;--image-left:${-100 * left / cropWidth}%;--image-top:${-100 * top / cropHeight}%`;
  return `<span class="${frame}"><span class="photo-crop" style="${cropStyle}">${image}</span></span>`;
}

function productPrice(product) {
  const from = Math.min(...product.options.map(({ price }) => price));
  return `${product.options.some(({ price }) => price !== from) ? 'Desde ' : ''}${money(from)}`;
}

function donutCard(product) {
  return `<button class="product-card" type="button" data-product="${product.id}">
    ${framedPhoto(product, 'product-photo')}<span class="product-name">${product.name}</span>
    <span class="product-price">${productPrice(product)}</span></button>`;
}

function groupDrinks(preparations) {
  const groups = new Map();
  for (const [preparation, drinks] of preparations) {
    for (const product of drinks) {
      const family = drinkFamilies.find(([id]) => product.id.startsWith(`${id}-`));
      const [id, name] = family ?? [product.id, product.name];
      const variantKey = id === 'frape-macchiato' ? 'caramel-macchiato' : id.replace(/^frape-/, '');
      if (!groups.has(variantKey)) groups.set(variantKey, { id, name, product, variants: new Map() });
      const { variants } = groups.get(variantKey);
      if (!variants.has(preparation)) variants.set(preparation, []);
      const flavor = family ? product.name.slice(name.length + 1) : '';
      variants.get(preparation).push({ product, flavor });
    }
  }
  return [...groups.values()];
}

function drinkCard({ id, name, product }) {
  return `<button class="product-card drink-card" type="button" data-drink="${id}" data-product="${product.id}">
    ${framedPhoto(product, 'drink-photo')}<span class="product-name">${name}</span>
  </button>`;
}

function snackCard(product) {
  return `<button class="snack-card" type="button" data-product="${product.id}">
    ${framedPhoto(product, 'snack-photo')}<span><strong>${product.name} ${productPrice(product)}</strong>
    <strong>${product.item}</strong><small>${product.description}</small></span></button>`;
}

function renderCatalog(category, section) {
  for (const tab of document.querySelectorAll('[data-category]')) {
    if (tab.dataset.category === category) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }

  if (category === 'donas') {
    catalog.innerHTML = `<div class="donut-sections">${donuts.map((group) => `<details class="donut-details${group.orange ? ' is-orange' : ' donut-collection'}${group.id === 'box' ? ' box-details' : ''}"${group.id === section ? ' open' : ''}>
      <summary>${group.title}</summary><div class="product-grid">${group.products.map(donutCard).join('')}</div>
      ${group.id === 'munchkins' ? `<img class="munchkins-box" src="${asset('donuts-image69.png')}" alt="Caja de Munchkins" loading="lazy">` : ''}</details>`).join('')}</div>`;
    return;
  }

  if (category === 'snacks') {
    catalog.innerHTML = `<div class="snack-grid">${snacks.map(snackCard).join('')}</div>`;
    return;
  }

  const groups = drinkGroups.get(category);
  const drinkCards = category === 'cafe' ? [{ ...boxOJoe, product: boxOJoe }, ...groups] : groups;
  catalog.innerHTML = `<div class="drink-grid">${drinkCards.map(drinkCard).join('')}</div>`;
}

function showRoute() {
  const requestedHash = location.hash.slice(1);
  const hash = legacyMenuRoutes.get(requestedHash) ?? requestedHash;
  if (hash !== requestedHash) history.replaceState(history.state, '', `#${hash}`);
  if (hash === 'contenido') return;
  const [pageName, path, productId] = hash.split('/');
  const page = pages.has(pageName) ? pageName : 'inicio';
  const category = drinkMenus.has(path) || path === 'snacks' ? path : 'donas';
  const section = donuts.some((group) => group.id === path) ? path : 'select';
  const changedPage = lastRoute && lastRoute.page !== page;
  const changedCategory = page === 'menu' && lastRoute?.category !== category;
  if (lastRoute && lastRoute.hash !== hash) {
    for (const dialog of [productDialog, checkout, cardViewer]) if (dialog.open) dialog.close();
  }
  for (const [id, element] of pages) element.hidden = id !== page;
  document.body.dataset.page = page;
  const heading = pages.get(page).querySelector('h1');
  const pageTitle = page === 'perfil' ? 'Mi perfil' : heading.textContent;
  document.title = page === 'inicio' ? 'Dunkin’ × Pokémon' : `${pageTitle} | Dunkin’ × Pokémon`;
  for (const link of document.querySelectorAll('.desktop-nav a, .navigation a')) {
    if (link.hash === `#${page}`) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (page === 'menu' && (changedPage || changedCategory || lastRoute?.section !== section)) {
    renderCatalog(category, section);
  }
  if (page === 'sucursales') showLocations();
  if (changedPage || changedCategory) {
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  }
  lastRoute = { page, category, section, hash };
  if (page === 'menu' && path === 'select' && campaign.some(({ id }) => id === productId)) {
    showProduct(products.get(productId));
  }
}

function pickSlide(index) {
  const count = campaign.length;
  const neighbors = Math.floor(count / 2);
  currentSlide = (index + count) % count;
  const current = campaign[currentSlide];
  for (const [slideIndex, slide] of [...carouselTrack.children].entries()) {
    const position = (slideIndex - currentSlide + count + neighbors) % count - neighbors;
    slide.classList.toggle('is-repositioning', Math.abs(Number(slide.dataset.position) - position) > neighbors);
    slide.dataset.position = position;
    const outside = Math.abs(position) > 1;
    if (outside && slide.contains(document.activeElement)) carousel.focus({ preventScroll: true });
    slide.toggleAttribute('inert', outside);
    const { name } = campaign[slideIndex];
    const revealed = slide.hasAttribute('data-revealed');
    slide.querySelector('button').setAttribute('aria-label', revealed
      ? (position === 0 ? `Ver carta de ${name}` : `Seleccionar a ${name}`)
      : `Revelar Pokémon ${slideIndex + 1}`);
    const dot = dots.children[slideIndex];
    dot.setAttribute('aria-label', revealed ? `Dona ${name}` : `Pokémon ${slideIndex + 1}`);
    dot.setAttribute('aria-pressed', String(position === 0));
  }
  if (carouselTrack.children[currentSlide].hasAttribute('data-revealed')) {
    const name = current.id === 'pikachu'
      ? `<img src="${asset('home-vector.svg')}" alt="Dona Pikachu. ${current.description}">`
      : `<p class="campaign-name">Dona ${current.name}</p>`;
    caption.innerHTML = `${name}<p class="campaign-hint">Toca la imagen para ver la carta</p>`;
  } else {
    caption.innerHTML = '<p class="campaign-hint">Toca la silueta para descubrirlo</p>';
  }
  document.querySelector('#campaign-order').href = `#menu/select/${current.id}`;
}

function followCarouselPointer(event) {
  if (event.pointerType !== 'mouse' || !motionPreference?.matches) return;
  const { clientX, clientY } = event;
  cancelAnimationFrame(cardPointerFrame);
  cardPointerFrame = requestAnimationFrame(() => {
    const { left, top, width, height } = carousel.getBoundingClientRect();
    if (!width || !height) return;
    const x = clamp(2 * (clientX - left) / width - 1, -1, 1);
    const y = clamp(2 * (clientY - top) / height - 1, -1, 1);
    carouselTrack.style.setProperty('--card-x', `${x * 22}px`);
    carouselTrack.style.setProperty('--card-y', `${y * 15}px`);
  });
}

function resetCarouselPointer() {
  cancelAnimationFrame(cardPointerFrame);
  carouselTrack.style.removeProperty('--card-x');
  carouselTrack.style.removeProperty('--card-y');
}

function positionViewingCard(x = 0, y = 0, pitch = 0, yaw = 0) {
  viewingCard.style.setProperty('--view-x', `${x}px`);
  viewingCard.style.setProperty('--view-y', `${y}px`);
  viewingCard.style.setProperty('--view-pitch', `${pitch}deg`);
  viewingCard.style.setProperty('--view-yaw', `${yaw}deg`);
}

function settleViewingCard(angle) {
  const halfTurns = Math.round(angle / 180);
  restingTurn = halfTurns * 180;
  viewingCard.style.setProperty('--view-turn', `${restingTurn}deg`);
  viewingCard.setAttribute('aria-label', halfTurns % 2 ? 'Ver frente de la carta' : 'Ver reverso de la carta');
}

function openCardViewer(trigger) {
  const character = campaign.find(({ id }) => id === trigger.dataset.viewCard);
  const origin = trigger.querySelector('.carousel-reveal-art').getBoundingClientRect();
  cardFront.src = asset(`card-${character.id}.png`);
  viewingCard.dataset.character = character.id;
  document.querySelector('#pokemon-viewer-title').textContent = `Carta de ${character.name}`;
  ignoreCardClick = false;
  positionViewingCard();
  settleViewingCard(0);
  cardViewer.showModal();
  const stage = cardStage.getBoundingClientRect();
  cardStage.style.setProperty('--card-origin-x', `${origin.left + origin.width / 2 - stage.left - stage.width / 2}px`);
  cardStage.style.setProperty('--card-origin-y', `${origin.top + origin.height / 2 - stage.top - stage.height / 2}px`);
}

function startCardDrag(event) {
  if (viewerDrag || event.button !== 0) return;
  const transform = getComputedStyle(cardTurntable).transform;
  let angle = restingTurn;
  if (transform.startsWith('matrix') && typeof DOMMatrixReadOnly !== 'undefined') {
    const matrix = new DOMMatrixReadOnly(transform);
    const visibleAngle = Math.atan2(matrix.m31, matrix.m11) * 180 / Math.PI;
    angle = visibleAngle + 360 * Math.round((restingTurn - visibleAngle) / 360);
  }
  viewerDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, angle, startAngle: angle, moved: false };
  ignoreCardClick = false;
  viewingCard.setPointerCapture(event.pointerId);
}

function moveViewingCard(event) {
  if (!viewerDrag) {
    if (event.pointerType !== 'mouse' || !motionPreference?.matches) return;
    const { width, height, left, top } = cardStage.getBoundingClientRect();
    const x = clamp((event.clientX - left) / width * 2 - 1, -1, 1);
    const y = clamp((event.clientY - top) / height * 2 - 1, -1, 1);
    positionViewingCard(x * 18, y * 12, y * -10, x * 13);
    return;
  }
  if (event.pointerId !== viewerDrag.id) return;
  const dx = event.clientX - viewerDrag.x;
  const dy = event.clientY - viewerDrag.y;
  if (!viewerDrag.moved && Math.hypot(dx, dy) < 5) return;
  viewerDrag.moved = true;
  const width = Math.max(1, viewingCard.offsetWidth);
  viewerDrag.angle = viewerDrag.startAngle + dx / width * 265;
  if (!motionPreference?.matches) return;
  const projectedWidth = width * Math.max(.35, Math.abs(Math.cos(viewerDrag.angle * Math.PI / 180)));
  const xLimit = clamp((cardStage.clientWidth - projectedWidth) / 2 - 12, 0, 150);
  const yLimit = clamp((cardStage.clientHeight - viewingCard.offsetHeight) / 2 - 12, 0, 115);
  viewingCard.classList.add('is-dragging');
  positionViewingCard(clamp(dx * .8, -xLimit, xLimit), clamp(dy * .72, -yLimit, yLimit), clamp(-dy * .19, -22, 22));
  viewingCard.style.setProperty('--view-turn', `${viewerDrag.angle}deg`);
}

function endCardDrag(event) {
  if (!viewerDrag || event.pointerId !== viewerDrag.id) return;
  const { moved, angle } = viewerDrag;
  viewerDrag = null;
  ignoreCardClick = moved;
  viewingCard.classList.remove('is-dragging');
  if (moved && event.type === 'pointerup') settleViewingCard(angle);
  else settleViewingCard(restingTurn);
  positionViewingCard();
}

function setupBoxPicker(form, product, existingLine, updatePrice) {
  const grid = form.querySelector('.box-picker-grid');
  const status = form.querySelector('#box-picker-status');
  const type = form.elements.option;
  const filters = form.querySelector('.box-type-filters');
  let shownTier = existingLine?.option ?? 1;
  let selected = [...(existingLine?.donuts ?? [])];

  function refreshCounts() {
    const counts = donutQuantities(selected);
    const filled = selected.length === product.boxSize;
    status.textContent = `${selected.length} de ${product.boxSize} ${product.boxSize === 1 ? 'dona elegida' : 'donas elegidas'}`;
    if (filters) {
      const tierCounts = donutQuantities(selected.map((id) => donutBoxTiers.get(id)));
      for (const button of filters.children) {
        const tier = Number(button.dataset.boxFilter);
        const count = tierCounts.get(tier) ?? 0;
        const badge = button.querySelector('.box-filter-count');
        badge.textContent = count;
        badge.hidden = count === 0;
        button.setAttribute('aria-pressed', String(tier === shownTier));
      }
    }
    for (const card of grid.children) {
      const count = counts.get(card.dataset.boxDonut) ?? 0;
      card.querySelector('.box-donut-count').textContent = count;
      card.querySelector('[data-box-action="remove"]').setAttribute('aria-disabled', String(count === 0));
      card.querySelector('[data-box-action="add"]').setAttribute('aria-disabled', String(filled));
    }
  }

  function renderChoices() {
    const available = filters ? mixedBoxDonuts[shownTier] : boxDonutOptions(product, Number(type.value));
    if (!filters && available.length === 1 && selected.length === 0) selected = [available[0].id];
    grid.innerHTML = available.map((donut) => `<li class="box-donut" data-box-donut="${donut.id}">
      ${framedPhoto(donut, 'box-donut-photo')}<span class="box-donut-name">${donut.name}</span>
      <div class="quantity" role="group" aria-label="Cantidad de ${donut.name}">
        <button type="button" data-box-action="remove" aria-label="Quitar ${donut.name} de la caja">−</button>
        <span class="box-donut-count"></span>
        <button type="button" data-box-action="add" aria-label="Agregar ${donut.name} a la caja">+</button>
      </div>
    </li>`).join('');
    refreshCounts();
  }

  type?.addEventListener('change', () => {
    selected = [];
    renderChoices();
  });
  filters?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-box-filter]');
    if (!button) return;
    const tier = Number(button.dataset.boxFilter);
    if (tier === shownTier) return;
    shownTier = tier;
    renderChoices();
  });
  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-box-action]');
    if (!button || button.getAttribute('aria-disabled') === 'true') return;
    const id = button.closest('[data-box-donut]').dataset.boxDonut;
    if (button.dataset.boxAction === 'add') selected.push(id);
    else selected.splice(selected.lastIndexOf(id), 1);
    refreshCounts();
    updatePrice();
  });
  renderChoices();
  return () => [...selected].sort();
}

function setupDrinkOptions(form, group, initialProduct, initialTemperature) {
  const { preparation, flavor, temperature, milk } = form.elements;
  const fixedTemperature = form.querySelector('.product-temperature');
  let currentProduct;
  let preferredTemperature = String(initialTemperature);
  const [initialPreparation, initialVariants] = [...group.variants].find(([, variants]) =>
    variants.some(({ product }) => product === initialProduct)) ?? group.variants.entries().next().value;

  function updateProduct() {
    const current = group.variants.get(preparation.value).find((entry) => entry.flavor === flavor.value);
    currentProduct = current.product;
    const temperatures = currentProduct.temperatures;
    temperature.replaceChildren(...temperatures.map((label, index) => new Option(label, index)));
    temperature.value = temperatures[preferredTemperature] ? preferredTemperature : '0';
    temperature.parentElement.hidden = temperatures.length === 1;
    fixedTemperature.hidden = temperatures.length > 1;
    fixedTemperature.querySelector('span').textContent = temperatures[0];
    milk.parentElement.hidden = !currentProduct.hasMilk;
  }

  function updateFlavors(previousFlavor) {
    const variants = group.variants.get(preparation.value);
    flavor.replaceChildren(...variants.map((entry) => new Option(entry.flavor, entry.flavor)));
    if (variants.some((entry) => entry.flavor === previousFlavor)) flavor.value = previousFlavor;
    flavor.parentElement.hidden = variants.length < 2;
    updateProduct();
  }

  preparation.value = initialPreparation;
  updateFlavors(initialVariants.find(({ product }) => product === initialProduct)?.flavor);
  preparation.addEventListener('change', () => updateFlavors(flavor.value));
  flavor.addEventListener('change', updateProduct);
  temperature.addEventListener('change', () => { preferredTemperature = temperature.value; });
  return () => currentProduct;
}

function showProduct(product, existingLine, preset) {
  const option = existingLine?.option ?? preset?.option ?? 0;
  const temperature = existingLine?.temperature ?? 0;
  const submitLabel = existingLine ? 'Guardar cambios' : 'Agregar al carrito';
  const mixedBox = product.boxSize > 1;
  const drink = drinkGroupByProduct.get(product.id);
  const isBeverage = Boolean(drink || product === boxOJoe);
  productDialog.classList.toggle('box-dialog', Boolean(product.boxSize));
  productDialog.classList.toggle('beverage-dialog', isBeverage);
  productContent.innerHTML = `<h2 id="product-title">${drink?.name ?? product.name}</h2>
    ${product.boxSize ? '' : framedPhoto(product, 'product-dialog-image')}
    ${product.capacity ? `<p class="product-capacity"><strong>Contenido</strong> ${product.capacity}</p>` : ''}
    ${product.description ? `<p>${product.description}</p>` : ''}
    <form class="product-form">
      ${drink ? `<label${drink.variants.size === 1 ? ' hidden' : ''}>Preparación<select name="preparation">${[...drink.variants.keys()].map((key) => `<option value="${key}">${preparationLabels[key]}</option>`).join('')}</select></label>
        <label hidden>Sabor<select name="flavor"></select></label>` : ''}
      ${product.optionLabel && !mixedBox ? `<label>${product.optionLabel}<select name="option">${product.options.map(({ label, price }, i) => `<option value="${i}"${i === option ? ' selected' : ''}>${label}${drink ? '' : ` · ${money(price)}`}</option>`).join('')}</select></label>` : ''}
      ${drink ? `<label hidden>Temperatura<select name="temperature"></select></label>
        <p class="product-temperature" hidden><strong>Temperatura</strong> <span></span></p>
        <label hidden>Tipo de leche<select name="milk">${milkTypes.map((label, i) => `<option value="${i}"${i === (existingLine?.milk ?? 0) ? ' selected' : ''}>${label}</option>`).join('')}</select></label>` : ''}
      ${isBeverage ? `<div class="drink-order-options">
        <label>Cantidad<input type="number" name="quantity" inputmode="numeric" min="1" max="${maxQuantity}" step="1" value="${existingLine?.quantity ?? 1}" required></label>
        <div class="drink-unit-price">Precio unitario <output aria-live="polite"></output></div>
      </div>` : ''}
      ${product.boxSize ? `<fieldset class="box-picker" aria-describedby="box-picker-status">
        <legend>Elige las donas de tu caja</legend>
        ${mixedBox ? `<p class="box-price-rule">Puedes mezclar tipos. Se aplica la tarifa de caja más alta de tu selección.</p>
          <div class="box-type-filters" role="group" aria-label="Tipos de dona">${product.options.map(({ label }, tier) =>
            `<button type="button" data-box-filter="${tier}" aria-pressed="false">${label}<span class="box-filter-count" hidden></span></button>`).join('')}</div>` : ''}
        <ul class="box-picker-grid"></ul></fieldset>
        <div class="box-submit"><div class="box-submit-summary"><p id="box-picker-status" role="status"></p>${mixedBox ? '<p class="box-price-type" aria-live="polite" hidden></p>' : ''}</div><button class="button" type="submit"></button></div>`
        : '<button class="button" type="submit"></button>'}
    </form>`;
  const form = productContent.querySelector('form');
  const submit = form.querySelector('button[type="submit"]');
  const rate = form.querySelector('.box-price-type');
  const unitPrice = form.querySelector('.drink-unit-price output');
  const quantityField = form.elements.quantity;
  const readProduct = drink ? setupDrinkOptions(form, drink, product, temperature) : () => product;
  const readQuantity = () => quantityField ? quantityField.valueAsNumber : (existingLine?.quantity ?? 1);
  let shownPhoto = product.image;
  const selection = () => {
    const picked = readBoxSelection?.();
    const selectedProduct = readProduct();
    const milk = selectedProduct.hasMilk ? Number(form.elements.milk.value) : 0;
    return {
      id: selectedProduct.id,
      option: mixedBox ? mixedBoxPriceOption(product, picked) : Number(form.elements.option?.value ?? 0),
      temperature: Number(form.elements.temperature?.value ?? 0),
      ...(milk ? { milk } : {}),
      ...(picked ? { donuts: picked } : {}),
    };
  };
  const updatePrice = () => {
    const line = selection();
    const selectedProduct = readProduct();
    if (selectedProduct.image !== shownPhoto) {
      productContent.querySelector('.product-dialog-image-frame').outerHTML = framedPhoto(selectedProduct, 'product-dialog-image');
      shownPhoto = selectedProduct.image;
    }
    const chosen = selectedProduct.options[line.option];
    const validQuantity = !quantityField || quantityField.validity.valid;
    const price = chosen && validQuantity ? money(chosen.price * (isBeverage ? readQuantity() : 1)) : productPrice(product);
    submit.textContent = validQuantity ? `${submitLabel} · ${price}` : submitLabel;
    submit.disabled = !validQuantity || Boolean(product.boxSize && line.donuts.length !== product.boxSize);
    if (unitPrice) unitPrice.textContent = money(chosen.price);
    if (rate) {
      rate.hidden = !chosen;
      rate.textContent = chosen ? `Tarifa ${chosen.label}` : '';
    }
  };
  const readBoxSelection = product.boxSize ? setupBoxPicker(form, product, existingLine, updatePrice) : null;
  updatePrice();
  form.addEventListener('change', updatePrice);
  quantityField?.addEventListener('input', updatePrice);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (submit.disabled || (quantityField && !quantityField.validity.valid)) return;
    const line = selection();
    const key = lineKey(line);
    const match = cart.find((entry) => lineKey(entry) === key);
    const amount = readQuantity();
    if (match !== existingLine && (match?.quantity ?? 0) + amount > maxQuantity) {
      submit.textContent = 'Límite de 99 unidades';
      return;
    }
    if (existingLine && match !== existingLine) cart = cart.filter((entry) => entry !== existingLine);
    if (match) match.quantity = match === existingLine ? amount : match.quantity + amount;
    else cart.push({ ...line, quantity: amount });
    productDialog.close();
    updateCart(existingLine ? key : undefined, 'edit');
    if (preset?.fromSuggestion) {
      const target = cartSuggestions.hidden ? document.querySelector('#start-checkout') : cartSuggestionsTitle;
      target.focus();
    }
    announce(existingLine ? 'Producto actualizado' : `${readProduct().name} se agregó a tu carrito`);
  });
  if (!productDialog.open) productDialog.showModal();
}

function openCheckout() {
  if (cart.length === 0) return;
  document.querySelector('#checkout-items').innerHTML = cart.map((line) => {
    const { product, variant, boxContents, total } = describeLine(line);
    return `<li><div><strong>${line.quantity} × ${product.name}${variant ? ` (${variant})` : ''}</strong>
      ${boxContents ? `<p class="receipt-box-contents">${boxContents}</p>` : ''}</div><span>${money(total)}</span></li>`;
  }).join('');
  document.querySelector('#checkout-total').textContent = `${money(getTotal())} MXN`;
  checkoutDetailsForm.reset();
  savedProfile.prepareCheckout();
  checkoutDetails.hidden = false;
  review.hidden = true;
  success.hidden = true;
  checkout.setAttribute('aria-labelledby', 'checkout-details-title');
  checkout.showModal();
  checkout.scrollTop = 0;
  document.querySelector('#checkout-details-title').focus();
}

function confirmOrder() {
  if (!checkout.open || cart.length === 0 || review.hidden) return;
  savedProfile.reviewPayment();
  const lineTexts = cart.map((line) => {
    const { product, variant, boxContents, total } = describeLine(line);
    const details = [variant, boxContents].filter(Boolean).join(' · ');
    return `${line.quantity} × ${product.name}${details ? ` (${details})` : ''} — ${money(total)}`;
  });
  const subject = 'Pedido simulado Dunkin’ × Pokémon';
  const message = [subject, '', ...lineTexts, '', `Total: ${money(getTotal())} MXN`].join('\n');
  const encoded = encodeURIComponent(message);
  document.querySelector('#share-whatsapp').href = `https://wa.me/?text=${encoded}`;
  document.querySelector('#share-email').href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encoded}`;
  cart = [];
  updateCart();
  review.hidden = true;
  success.hidden = false;
  checkout.setAttribute('aria-labelledby', 'success-title');
  document.querySelector('#success-title').focus();
}

const info = {
  nutricion: ['Información nutricional', 'La información nutricional de los productos queda pendiente.'],
  privacidad: ['Política de privacidad', 'El carrito y lo que guardas en Perfil se conservan en este navegador. Los datos que escribes solo para un pedido se borran al continuar o cerrar. Si compartes el pedido, el mensaje incluye los productos y el total.'],
  terminos: ['Términos y condiciones', 'El menú es ilustrativo. Los pedidos son simulados, sin cobros ni entregas.'],
};

navToggle.addEventListener('click', () => {
  navigation.showModal();
  navToggle.setAttribute('aria-expanded', 'true');
});
navigation.addEventListener('close', () => { navToggle.setAttribute('aria-expanded', 'false'); });
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) navigation.close();
});

for (const dialog of [navigation, productDialog, checkout, infoDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-info]');
  if (!trigger) return;
  if (navigation.open) navigation.close();
  const [title, body] = info[trigger.dataset.info];
  document.querySelector('#info-title').textContent = title;
  document.querySelector('#info-body').textContent = body;
  infoDialog.showModal();
});

document.querySelector('main').addEventListener('click', (event) => {
  const button = event.target.closest('[data-product]');
  if (!button) return;
  showProduct(products.get(button.dataset.product), undefined, {
    option: Number(button.dataset.option ?? 0),
    fromSuggestion: cartSuggestionsList.contains(button),
  });
});

cartItems.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const key = button.closest('[data-line]').dataset.line;
  const line = cart.find((entry) => lineKey(entry) === key);
  if (action === 'edit') {
    showProduct(products.get(line.id), line);
    return;
  }
  if (action === 'remove' || (action === 'minus' && line.quantity === 1)) {
    cart = cart.filter((entry) => entry !== line);
    announce(`${products.get(line.id).name} se quitó del carrito`);
  } else {
    line.quantity += action === 'plus' ? 1 : -1;
    announce(`Cantidad actualizada a ${line.quantity}`);
  }
  updateCart(key, action);
});

document.querySelector('#start-checkout').addEventListener('click', openCheckout);
checkoutDetailsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!checkout.open || checkoutDetails.hidden || !checkoutDetailsForm.reportValidity()) return;
  savedProfile.reviewDelivery();
  checkoutDetailsForm.reset();
  checkoutDetails.hidden = true;
  review.hidden = false;
  checkout.setAttribute('aria-labelledby', 'checkout-title');
  checkout.scrollTop = 0;
  document.querySelector('#checkout-title').focus();
});
document.querySelector('#confirm-order').addEventListener('click', confirmOrder);
checkout.addEventListener('close', () => {
  checkoutDetailsForm.reset();
  savedProfile.clearCheckout();
  if (!success.hidden && document.body.dataset.page === 'delivery') document.querySelector('#empty-cart .button').focus();
});

carouselTrack.innerHTML = campaign.map(({ id, slide, image }) => `<div class="carousel-slide" data-character="${id}">
  <button class="carousel-art" type="button" data-view-card="${id}">
    <img class="carousel-silhouette" src="${asset(image)}" alt="" draggable="false">
    <img class="carousel-reveal-art" src="${asset(slide)}" alt="" draggable="false">
  </button></div>`).join('');
carouselTrack.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-view-card]');
  const slide = trigger?.closest('.carousel-slide');
  if (!slide || slide.hasAttribute('inert')) return;
  const index = campaign.findIndex(({ id }) => id === trigger.dataset.viewCard);
  if (index === currentSlide && slide.hasAttribute('data-revealed')) {
    openCardViewer(trigger);
    return;
  }
  slide.setAttribute('data-revealed', '');
  pickSlide(index);
});
viewingCard.addEventListener('pointerdown', startCardDrag);
cardViewer.addEventListener('pointermove', moveViewingCard, { passive: true });
cardViewer.addEventListener('pointerleave', () => { if (!viewerDrag) positionViewingCard(); });
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  viewingCard.addEventListener(event, endCardDrag);
}
viewingCard.addEventListener('click', (event) => {
  if (event.detail && ignoreCardClick) return;
  settleViewingCard(restingTurn + 180);
});
cardViewer.addEventListener('click', (event) => { if (event.target === cardViewer) cardViewer.close(); });
cardViewer.addEventListener('close', () => {
  viewerDrag = null;
  viewingCard.classList.remove('is-dragging');
});
dots.innerHTML = campaign.map((_, index) => `<button class="carousel-dot" type="button" data-index="${index}"></button>`).join('');
dots.addEventListener('click', (event) => {
  const dot = event.target.closest('[data-index]');
  if (dot) pickSlide(Number(dot.dataset.index));
});
previousSlide.addEventListener('click', () => pickSlide(currentSlide - 1));
nextSlide.addEventListener('click', () => pickSlide(currentSlide + 1));
carousel.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  pickSlide(currentSlide + (event.key === 'ArrowRight' ? 1 : -1));
});
carousel.addEventListener('pointermove', followCarouselPointer, { passive: true });
carousel.addEventListener('pointerleave', resetCarouselPointer);
motionPreference?.addEventListener('change', resetCarouselPointer);
carousel.addEventListener('pointerdown', (event) => {
  didSwipe = false;
  if (event.pointerType === 'touch') pointerStart = event.clientX;
});
carousel.addEventListener('pointercancel', () => { pointerStart = undefined; });
carousel.addEventListener('pointerup', (event) => {
  if (pointerStart === undefined) return;
  const distance = event.clientX - pointerStart;
  pointerStart = undefined;
  if (Math.abs(distance) < 45) return;
  didSwipe = true;
  pickSlide(currentSlide + (distance < 0 ? 1 : -1));
});
carousel.addEventListener('click', (event) => {
  if (didSwipe && event.detail > 0) event.stopPropagation();
}, true);

window.addEventListener('hashchange', showRoute);
pickSlide(currentSlide);
renderCart();
showRoute();
