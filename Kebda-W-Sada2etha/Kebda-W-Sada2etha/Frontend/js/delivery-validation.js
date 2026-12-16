// Shared by the browser forms and the API so both apply the same rules.
(function () {
  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function normalizePhone(phone) {
    return text(phone)
      .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - '٠'.charCodeAt(0)))
      .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - '۰'.charCodeAt(0)));
  }

  function validEmail(email) {
    const [local, domain, extra] = email.split('@');
    if (email.length > 254 || !local || local.length > 64 || !domain || extra !== undefined) return false;

    const localPart = /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+$/i;
    if (!local.split('.').every((part) => localPart.test(part))) return false;

    const labels = domain.split('.');
    const domainLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
    const topLevelDomain = /^(?:[a-z]{2,63}|xn--[a-z0-9-]+)$/i;
    return labels.length >= 2 && labels.every((label) => domainLabel.test(label))
      && topLevelDomain.test(labels.at(-1));
  }

  function validateDelivery({ name, email, phone, area, street }) {
    const customerName = text(name);
    const streetAddress = text(street);
    if (!/\p{L}/u.test(customerName) || customerName.length > 100) {
      return { field: 'name', message: 'Enter your name, up to 100 characters.' };
    }
    if (!validEmail(text(email))) {
      return { field: 'email', message: 'Enter a valid email address, such as name@example.com.' };
    }
    if (!/^[0-9]{11}$/.test(normalizePhone(phone))) {
      return { field: 'phone', message: 'Phone number must contain exactly 11 digits.' };
    }
    if (!text(area)) {
      return { field: 'area', message: 'Choose a delivery area from the list.' };
    }
    if (!/\p{L}/u.test(streetAddress) || streetAddress.length > 250) {
      return { field: 'street', message: 'Enter your street address, up to 250 characters.' };
    }
    return null;
  }

  const validation = { normalizePhone, validateDelivery };
  if (typeof module === 'object' && module.exports) module.exports = validation;
  else window.DeliveryValidation = validation;
})();
