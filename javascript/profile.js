'use strict';

const savedProfile = (() => {
  const storageKey = 'dunkin-pokemon-profile-v1';
  const sessionKey = 'dunkin-pokemon-profile-session-v1';
  const checkoutForm = document.querySelector('#checkout-details-form');
  const checkoutDialog = checkoutForm.closest('dialog');
  const addressPicker = document.querySelector('#saved-address-picker');
  const addressSelect = document.querySelector('#checkout-saved-address');
  const cardSelect = document.querySelector('#checkout-saved-card');
  const addressSummary = document.querySelector('#checkout-address-summary');
  const paymentSummary = document.querySelector('#checkout-method-summary');
  const addressInputs = [...checkoutForm.querySelectorAll('[data-address-field]')];
  const status = document.querySelector('#profile-status');
  const title = document.querySelector('#profile-title');
  const sessionContent = document.querySelector('#profile-session-content');
  const signedOutContent = document.querySelector('#profile-signed-out');
  const cardToggle = document.querySelector('#member-card-toggle');
  const cardFront = document.querySelector('#member-card-front');
  const cardBack = document.querySelector('#member-card-back');

  const collections = {
    addresses: {
      singular: 'dirección', editor: '#address-editor',
      fields: ['label', 'street', 'neighborhood', 'postal', 'municipality', 'reference'],
      describe: ({ street, neighborhood, postal, municipality }) => `${street}, ${neighborhood}, ${postal} ${municipality}`,
    },
    cards: {
      singular: 'tarjeta', editor: '#card-editor',
      fields: ['label', 'network', 'lastFour'],
      describe: ({ network, lastFour }) => `${network} •••• ${lastFour}`,
    },
  };
  let memory = { addresses: [], cards: [] };
  let storageWritable = true;
  let signedIn = true;
  let checkoutAddresses = [];

  try {
    signedIn = localStorage.getItem(sessionKey) !== 'closed';
  } catch {
    // The example profile still works when browser storage is unavailable.
  }

  function readProfile() {
    if (!storageWritable) return memory;
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey)) ?? {};
      return Object.fromEntries(Object.entries(collections).map(([type, { fields }]) => {
        const entries = Array.isArray(stored[type]) ? stored[type] : [];
        const valid = entries.filter((entry) => entry && typeof entry.id === 'string'
          && fields.every((field) => typeof entry[field] === 'string')
          && (type !== 'cards' || /^[0-9]{4}$/.test(entry.lastFour)));
        return [type, valid.map((entry) => ({
          id: entry.id, ...Object.fromEntries(fields.map((field) => [field, entry[field]])),
        }))];
      }));
    } catch {
      return memory;
    }
  }

  function writeProfile(profile) {
    memory = profile;
    if (!storageWritable) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(profile));
    } catch {
      storageWritable = false;
    }
  }

  function renderCollection(type, entries) {
    const collection = collections[type];
    const list = document.querySelector(`#saved-${type}`);
    list.hidden = entries.length === 0;
    document.querySelector(`#empty-${type}`).hidden = entries.length > 0;
    list.replaceChildren(...entries.map((entry) => {
      const item = document.createElement('li');
      item.className = 'saved-entry';
      const content = document.createElement('div');
      const label = document.createElement('strong');
      const description = document.createElement('p');
      label.textContent = entry.label;
      description.textContent = collection.describe(entry);
      content.append(label, description);

      const remove = document.createElement('button');
      remove.className = 'text-link';
      remove.type = 'button';
      remove.textContent = 'Quitar';
      remove.setAttribute('aria-label', `Quitar ${collection.singular} ${entry.label}`);
      remove.addEventListener('click', () => {
        const profile = readProfile();
        profile[type] = profile[type].filter(({ id }) => id !== entry.id);
        writeProfile(profile);
        renderCollection(type, profile[type]);
        status.textContent = `Se quitó ${entry.label}.`;
        document.querySelector(`${collection.editor} summary`).focus();
      });
      item.append(content, remove);
      return item;
    }));
  }

  function renderProfile() {
    title.textContent = signedIn ? '¡Hola, Daniela!' : 'Mi perfil';
    sessionContent.hidden = !signedIn;
    signedOutContent.hidden = signedIn;
    const profile = readActiveProfile();
    for (const type of Object.keys(collections)) renderCollection(type, profile[type]);
  }

  function readActiveProfile() {
    return signedIn ? readProfile() : { addresses: [], cards: [] };
  }

  function showCardBack(show) {
    cardToggle.setAttribute('aria-expanded', String(show));
    cardToggle.querySelector('span').textContent = show ? 'Ver frente' : 'Ver reverso';
    cardFront.setAttribute('aria-hidden', String(show));
    cardBack.setAttribute('aria-hidden', String(!show));
  }

  cardToggle.addEventListener('click', () => showCardBack(cardToggle.getAttribute('aria-expanded') === 'false'));

  function applySession(next) {
    if (signedIn === next) return;
    signedIn = next;
    if (!signedIn) {
      showCardBack(false);
      for (const { editor } of Object.values(collections)) {
        const details = document.querySelector(editor);
        details.querySelector('form').reset();
        details.open = false;
      }
      if (checkoutDialog.open) checkoutDialog.close();
    }
    status.textContent = '';
    renderProfile();
  }

  function setSession(next) {
    applySession(next);
    try {
      if (next) localStorage.removeItem(sessionKey);
      else localStorage.setItem(sessionKey, 'closed');
    } catch {
      // The session state is kept in memory for this page.
    }
    title.focus();
  }

  document.querySelector('#profile-sign-out').addEventListener('click', () => setSession(false));
  document.querySelector('#profile-sign-in').addEventListener('click', () => setSession(true));

  for (const [type, { editor, fields }] of Object.entries(collections)) {
    const details = document.querySelector(editor);
    const form = details.querySelector('form');
    form.querySelector('[data-profile-example]').addEventListener('click', () => {
      for (const control of form.querySelectorAll('[data-sample]')) control.value = control.dataset.sample;
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!signedIn) return;
      const controls = fields.map((field) => form.elements.namedItem(field));
      for (const control of controls) control.value = control.value.trim();
      if (!form.reportValidity()) return;

      const profile = readProfile();
      const id = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
      const entry = { id, ...Object.fromEntries(controls.map(({ name, value }) => [name, value])) };
      profile[type].push(entry);
      writeProfile(profile);
      renderCollection(type, profile[type]);
      form.reset();
      details.open = false;
      details.querySelector('summary').focus();
      status.textContent = storageWritable ? `Se guardó ${entry.label}.` : `Se guardó ${entry.label} para esta sesión.`;
    });
  }

  function populateSelect(select, entries, describe) {
    const placeholder = select.options[0];
    select.replaceChildren(placeholder, ...entries.map((entry) => new Option(`${entry.label} · ${describe(entry)}`, entry.id)));
    select.value = '';
  }

  function prepareCheckout() {
    const { addresses, cards } = readActiveProfile();
    checkoutAddresses = addresses;
    populateSelect(addressSelect, addresses, collections.addresses.describe);
    addressPicker.hidden = addresses.length === 0;
    populateSelect(cardSelect, cards, collections.cards.describe);
    addressSummary.hidden = true;
    paymentSummary.hidden = true;
  }

  addressSelect.addEventListener('change', () => {
    const address = checkoutAddresses.find(({ id }) => id === addressSelect.value);
    for (const input of addressInputs) input.value = address?.[input.dataset.addressField] ?? '';
  });

  document.querySelector('#fill-checkout-example').addEventListener('click', () => {
    for (const input of checkoutForm.querySelectorAll('[data-example]')) {
      if (!addressSelect.value || !input.hasAttribute('data-address-field')) input.value = input.dataset.example;
    }
  });

  function reviewDelivery() {
    const address = checkoutAddresses.find(({ id }) => id === addressSelect.value);
    const unchanged = address && addressInputs.every((input) => input.value.trim() === address[input.dataset.addressField]);
    addressSummary.hidden = !unchanged;
    addressSummary.textContent = unchanged ? `Entrega en ${address.label} · ${collections.addresses.describe(address)}` : '';
    clearAddress();
  }

  function reviewPayment() {
    paymentSummary.hidden = !cardSelect.value;
    paymentSummary.textContent = cardSelect.value ? `Forma de pago elegida · ${cardSelect.selectedOptions[0].textContent}` : '';
  }

  function clearAddress() {
    checkoutAddresses = [];
    populateSelect(addressSelect, [], collections.addresses.describe);
    addressPicker.hidden = true;
  }

  function clearCheckout() {
    clearAddress();
    populateSelect(cardSelect, [], collections.cards.describe);
    addressSummary.textContent = '';
    paymentSummary.textContent = '';
  }

  window.addEventListener('storage', (event) => {
    if (event.key === sessionKey || event.key === null) applySession(event.newValue !== 'closed');
    if (event.key === storageKey || event.key === null) renderProfile();
  });
  renderProfile();
  return { prepareCheckout, reviewDelivery, reviewPayment, clearCheckout };
})();
