function money(amount) {
  return amount.toLocaleString('en-EG', { maximumFractionDigits: 2 }) + ' EGP';
}

async function loadDeliveryFees(select) {
  const areas = await apiRequest('/delivery-areas');
  const currentArea = select.value;
  select.replaceChildren(new Option('Choose a delivery area', ''));
  for (const { name, fee } of areas) select.add(new Option(name + ' · ' + money(fee), name));
  if (areas.some(({ name }) => name === currentArea)) select.value = currentArea;
  return new Map(areas.map(({ name, fee }) => [name, fee]));
}

function showDeliveryTotal(prefix, subtotalInPiastres, fee) {
  const hasArea = fee !== undefined;
  document.getElementById(prefix + 'Subtotal').textContent = money(subtotalInPiastres / 100);
  document.getElementById(prefix + 'DeliveryFee').textContent = hasArea ? money(fee) : 'Choose an area';
  document.getElementById(prefix + 'Total').textContent = hasArea
    ? money((subtotalInPiastres + Math.round(fee * 100)) / 100)
    : '—';
}

