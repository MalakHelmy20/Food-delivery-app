// Each category page declares its category on #cards.
function buildCard(dish) {
  const card = document.createElement('a');
  card.className = 'card';
  card.href = 'dish.html?id=' + encodeURIComponent(dish.slug);

  const img = document.createElement('img');
  img.src = dish.image || 'images/cat-main-plates.jpg';
  img.alt = dish.name;
  img.width = 576;
  img.height = 360;

  const title = document.createElement('h2');
  title.textContent = dish.name;

  const description = document.createElement('p');
  description.className = 'desc';
  description.textContent = dish.description;

  const price = document.createElement('p');
  price.className = 'price';
  const currency = document.createElement('span');
  currency.textContent = 'EGP';
  price.append(dish.price + ' ', currency);

  card.append(img, title, description, price);
  return card;
}

async function loadDishes() {
  const box = document.getElementById('cards');
  const count = document.getElementById('count');
  try {
    const dishes = await apiRequest('/dishes?category=' + encodeURIComponent(box.dataset.category));
    box.replaceChildren(...dishes.map(buildCard));
    count.textContent = dishes.length + (dishes.length === 1 ? ' DISH' : ' DISHES');
    if (!dishes.length) box.textContent = 'No dishes in this category yet.';
  } catch (error) {
    box.textContent = 'Could not load the dishes. Please reload the page.';
    count.textContent = '';
  }
}

loadDishes();

