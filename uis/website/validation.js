(() => {
  const form = document.querySelector('#registration-form');
  if (!form) return;

  const country = document.querySelector('#country');
  const city = document.querySelector('#city');
  const favorite = document.querySelector('#favorite-location');
  const success = document.querySelector('#success-message');
  const citiesByCountry = {
    CO: ['Medellín', 'Bogotá', 'Cali'],
    US: ['Miami', 'Orlando']
  };
  const locationsByCity = {
    'CO|Medellín': ['Brasaland El Poblado', 'Brasaland Laureles', 'Brasaland Envigado', 'Brasaland Sabaneta'],
    'CO|Bogotá': ['Brasaland Usaquén', 'Brasaland Chapinero', 'Brasaland Zona Rosa'],
    'CO|Cali': ['Brasaland Granada', 'Brasaland Ciudad Jardín', 'Brasaland Unicentro'],
    'US|Miami': ['Brasaland Brickell', 'Brasaland Coral Gables'],
    'US|Orlando': ['Brasaland Downtown', 'Brasaland International Drive']
  };

  function setOptions(select, placeholder, options) {
    select.replaceChildren(new Option(placeholder, ''));
    options.forEach((value) => select.add(new Option(value, value)));
  }

  country.addEventListener('change', () => {
    const cities = citiesByCountry[country.value] || [];
    setOptions(city, cities.length ? 'Selecciona una ciudad' : 'Selecciona primero un país', cities);
    city.disabled = cities.length === 0;
    city.value = '';
    setOptions(favorite, 'Selecciona una ciudad primero', []);
    favorite.disabled = true;
    resetState('city');
    resetState('favorite-location');
  });

  city.addEventListener('change', () => {
    const locations = locationsByCity[`${country.value}|${city.value}`] || [];
    setOptions(favorite, 'Ninguna / Prefiero no indicar', locations);
    favorite.disabled = !city.value;
  });

  const messages = {
    'full-name': 'Ingresa tu nombre completo (nombre y apellido)',
    email: 'Ingresa un email válido (ejemplo: nombre@correo.com)',
    phone: 'El teléfono debe incluir código de país (ejemplo: +57 300 123 4567 o +1 305 123 4567)',
    country: 'Selecciona tu país',
    city: 'Selecciona tu ciudad',
    source: 'Cuéntanos cómo conociste Brasaland',
    'birth-date': 'Debes ser mayor de 18 años para registrarte en Brasa Points',
    terms: 'Debes aceptar los términos del programa Brasa Points para continuar'
  };

  function showError(id, message) {
    const target = document.querySelector(`#${id}-error`);
    const input = document.querySelector(`#${id}`);
    if (target) target.textContent = message;
    if (input) {
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      input.dataset.state = message ? 'invalid' : 'valid';
    }
  }

  function resetState(id) {
    const input = document.getElementById(id);
    const target = document.getElementById(`${id}-error`);
    input.removeAttribute('aria-invalid');
    delete input.dataset.state;
    if (target) target.textContent = '';
  }

  function isAdult(value) {
    if (!value) return false;
    const birth = new Date(`${value}T00:00:00`);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    if (today.getMonth() < birth.getMonth()
      || (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
      age -= 1;
    }
    return !Number.isNaN(birth.getTime()) && age >= 18;
  }

  function isValidPhone(value, selectedCountry) {
    const match = /^\+(57|1)\s?(\d[\d\s-]*\d)$/.exec(value.trim());
    if (!match) return false;
    const [, prefix, number] = match;
    const digits = number.replace(/[\s-]/g, '');
    const expectedPrefix = { CO: '57', US: '1' }[selectedCountry];
    return (!expectedPrefix || prefix === expectedPrefix)
      && digits.length >= 7 && prefix.length + digits.length <= 15;
  }

  function getChecks() {
    const values = Object.fromEntries(new FormData(form).entries());
    const nameParts = (values.fullName || '').trim().split(/\s+/).filter(Boolean);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '');
    return {
      'full-name': nameParts.length >= 2,
      email: emailValid,
      phone: isValidPhone(values.phone || '', values.country),
      country: Object.hasOwn(citiesByCountry, values.country),
      city: (citiesByCountry[values.country] || []).includes(values.city),
      source: Boolean(values.source),
      'birth-date': isAdult(values.birthDate),
      terms: form.elements.terms.checked
    };
  }

  function validate() {
    const checks = getChecks();
    Object.entries(checks).forEach(([id, valid]) => showError(id, valid ? '' : messages[id]));
    return Object.values(checks).every(Boolean);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    success.classList.add('hidden');
    if (!validate()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }
    success.classList.remove('hidden');
    success.focus();
  });

  function revalidate(event) {
    success.classList.add('hidden');
    const id = event.target.id;
    const checks = getChecks();
    if (Object.hasOwn(messages, id)) {
      showError(id, checks[id] ? '' : messages[id]);
    }
    if (id === 'country' && form.elements.phone.value) {
      showError('phone', checks.phone ? '' : messages.phone);
    }
  }

  form.addEventListener('input', revalidate);
  form.addEventListener('change', revalidate);

  document.querySelector('#reset-form-btn').addEventListener('click', () => {
    form.reset();
    setOptions(city, 'Selecciona primero un país', []);
    city.disabled = true;
    setOptions(favorite, 'Selecciona una ciudad primero', []);
    favorite.disabled = true;
    Object.keys(messages).forEach(resetState);
    resetState('favorite-location');
    success.classList.add('hidden');
    document.querySelector('#full-name').focus();
  });
})();
