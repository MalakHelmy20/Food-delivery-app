// Manage page: list the dishes and add, edit or delete one.
// The dishes come from /api/dishes, so the page shows what is in MongoDB.

const PAGES = {
  'Sandwiches': 'sandwiches.html',
  'Main Plates': 'main-plates.html',
  'Sides & Drinks': 'sides.html',
  'Desserts': 'desserts.html'
};

const form = document.getElementById('dishForm');
const nameInput = document.getElementById('name');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('price');
const descriptionInput = document.getElementById('description');
const imageInput = document.getElementById('image');
const caloriesInput = document.getElementById('calories');
const prepInput = document.getElementById('prep');
const servesInput = document.getElementById('serves');
const ingredientsInput = document.getElementById('ingredients');
const allergensInput = document.getElementById('allergens');
const formTitle = document.getElementById('formTitle');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const statusLine = document.getElementById('status');
const list = document.getElementById('list');
const count = document.getElementById('count');

let editingId = '';

function say(text) {
  statusLine.textContent = text;
}

function imagePath(text) {
  const value = text.trim();
  if (!value || value.startsWith('images/') || value.startsWith('http')) return value;
  return 'images/dishes/' + value;
}

function listOf(text) {
  return text.split(',').map((part) => part.trim()).filter(Boolean);
}

function slugOf(name) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function row(dish) {
  const item = document.createElement('div');
  item.className = 'manage-row';

  const label = document.createElement('span');
  label.className = 'manage-name';
  label.textContent = dish.name;

  const category = document.createElement('span');
  category.className = 'manage-category';
  category.textContent = dish.category;

  const price = document.createElement('span');
  price.className = 'manage-price';
  price.textContent = dish.price + ' EGP';

  const edit = document.createElement('button');
  edit.type = 'button';
  edit.textContent = 'Edit';
  edit.onclick = () => startEdit(dish);

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'danger';
  del.textContent = 'Delete';
  del.onclick = () => removeDish(dish);

  item.append(label, category, price, edit, del);
  return item;
}

async function loadDishes() {
  try {
    const dishes = await apiRequest('/dishes');
    dishes.sort((a, b) => a.category.localeCompare(b.category) || a.price - b.price);
    list.replaceChildren(...dishes.map(row));
    if (!dishes.length) list.textContent = 'No dishes yet.';
    count.textContent = '(' + dishes.length + ')';
  } catch (error) {
    list.textContent = 'Could not load the dishes.';
    say(error.message);
  }
}

function startEdit(dish) {
  editingId = dish._id;
  nameInput.value = dish.name;
  categoryInput.value = dish.category;
  priceInput.value = dish.price;
  descriptionInput.value = dish.description;
  imageInput.value = dish.image || '';
  caloriesInput.value = dish.calories || 0;
  prepInput.value = dish.prep || 0;
  servesInput.value = dish.serves || '1';
  ingredientsInput.value = (dish.ingredients || []).join(', ');
  allergensInput.value = (dish.allergens || []).join(', ');
  formTitle.textContent = 'Edit dish';
  saveBtn.textContent = 'Save';
  cancelBtn.hidden = false;
}

function resetForm() {
  form.reset();
  editingId = '';
  formTitle.textContent = 'Add a dish';
  saveBtn.textContent = 'Add dish';
  cancelBtn.hidden = true;
}

async function removeDish(dish) {
  if (!confirm('Delete ' + dish.name + '?')) return;
  try {
    await apiRequest('/dishes/' + dish._id, { method: 'DELETE' });
    say('Deleted ' + dish.name + '.');
    if (editingId === dish._id) resetForm();
    loadDishes();
  } catch (error) {
    say(error.message);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const category = categoryInput.value;
  const body = {
    name: name,
    slug: slugOf(name),
    category: category,
    page: PAGES[category],
    price: Number(priceInput.value),
    description: descriptionInput.value.trim(),
    image: imagePath(imageInput.value),
    calories: Number(caloriesInput.value) || 0,
    prep: Number(prepInput.value) || 0,
    serves: servesInput.value.trim() || '1',
    ingredients: listOf(ingredientsInput.value),
    allergens: listOf(allergensInput.value)
  };

  saveBtn.disabled = true;
  try {
    if (editingId) {
      await apiRequest('/dishes/' + editingId, sendJson('PUT', body));
      say('Saved ' + name + '.');
    } else {
      await apiRequest('/dishes', sendJson('POST', body));
      say('Added ' + name + '.');
    }
    resetForm();
    loadDishes();
  } catch (error) {
    say(error.message);
  } finally {
    saveBtn.disabled = false;
  }
});

cancelBtn.onclick = resetForm;

loadDishes();
