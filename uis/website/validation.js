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
    clearError('city');
    clearError('favorite-location');
  });

  city.addEventListener('change', () => {
    const locations = locationsByCity[`${country.value}|${city.value}`] || [];
    setOptions(favorite, 'Ninguna / Prefiero no indicar', locations);
    favorite.disabled = !city.value;
    clearError('city');
  });

  const messages = {
    fullName: 'Ingresa tu nombre completo (nombre y apellido)',
    email: 'Ingresa un email válido (ejemplo: nombre@correo.com)',
    phone: 'El teléfono debe incluir código de país (ejemplo: +57 300 123 4567 o +1 305 123 4567)',
    country: 'Selecciona tu país',
    city: 'Selecciona tu ciudad',
    source: 'Cuéntanos cómo conociste Brasaland',
    birthDate: 'Debes ser mayor de 18 años para registrarte en Brasa Points',
    terms: 'Debes aceptar los términos del programa Brasa Points para continuar'
  };

  function showError(id, message) {
    const target = document.querySelector(`#${id}-error`);
    const input = document.querySelector(`#${id}`);
    if (target) target.textContent = message;
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function clearError(id) {
    showError(id, '');
  }

  function isAdult(value) {
    if (!value) return false;
    const birth = new Date(`${value}T00:00:00`);
    const today = new Date();
    const cutoff = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    return !Number.isNaN(birth.getTime()) && birth <= cutoff;
  }

  function validate() {
    const values = Object.fromEntries(new FormData(form).entries());
    const nameParts = (values.fullName || '').trim().split(/\s+/).filter(Boolean);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email || '');
    const phonePattern = values.country === 'CO'
      ? /^\+57\s?\d[\d\s-]{6,14}$/.test(values.phone || '')
      : values.country === 'US'
        ? /^\+1\s?\d[\d\s-]{6,14}$/.test(values.phone || '')
        : /^\+(57|1)\s?\d[\d\s-]{6,14}$/.test(values.phone || '');

    const checks = {
      fullName: nameParts.length >= 2,
      email: emailValid,
      phone: phonePattern,
      country: Boolean(values.country),
      city: Boolean(values.city),
      source: Boolean(values.source),
      birthDate: isAdult(values.birthDate),
      terms: form.elements.terms.checked
    };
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

  form.addEventListener('input', (event) => {
    const id = event.target.id;
    if (id && messages[id]) clearError(id);
  });
  form.addEventListener('change', (event) => {
    const id = event.target.id;
    if (id && messages[id]) clearError(id);
  });
})();
