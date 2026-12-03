/* Hawkes Electrical Services — small, dependency-free enhancements.
   Every page can be opened directly from disk. No build command is needed. */

(() => {
  'use strict';

  // Fixed navigation: transparent over the opening image, solid after scrolling.
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('main-nav');

  function updateHeader() {
    const atTop = window.scrollY < 24;
    document.body.classList.toggle('at-top', atTop);
    header?.classList.toggle('is-scrolled', !atTop);
  }

  function closeMenu() {
    nav?.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', open);
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menuButton.focus();
    }
  });

  // Native dialog: service information and commercial sector image pages.
  const serviceDialog = document.querySelector('[data-service-dialog]');
  const dialogContent = document.querySelector('[data-dialog-content]');
  let serviceOpener = null;

  document.querySelectorAll('[data-service]').forEach(button => {
    button.addEventListener('click', () => {
      const template = document.getElementById(`service-template-${button.dataset.service}`);
      if (!template || !serviceDialog || !dialogContent) return;
      dialogContent.replaceChildren(template.content.cloneNode(true));
      const title = dialogContent.querySelector('h2');
      if (title) {
        title.id = 'service-dialog-title';
        serviceDialog.setAttribute('aria-labelledby', title.id);
      }
      serviceOpener = button;
      serviceDialog.classList.toggle('sector-dialog', button.dataset.service.startsWith('sector-'));
      serviceDialog.showModal();
      document.body.classList.add('dialog-open');
    });
  });

  document.querySelector('[data-dialog-close]')?.addEventListener('click', () => serviceDialog.close());
  serviceDialog?.addEventListener('click', event => {
    if (event.target !== serviceDialog) return;
    const box = serviceDialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    if (outside) serviceDialog.close();
  });
  serviceDialog?.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    serviceOpener?.focus();
  });

  // Deep links from service and sector links remain ordinary HTML anchors.
  function openLinkedDetails() {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target?.tagName === 'DETAILS') target.open = true;
  }
  openLinkedDetails();
  window.addEventListener('hashchange', openLinkedDetails);

  // Contact: validate locally and create a real email draft rather than a fake
  // "sent" message. No enquiry is posted to a server or saved in browser storage.
  const form = document.querySelector('[data-enquiry-form]');
  if (form) {
    const query = new URLSearchParams(window.location.search);
    const typeField = form.elements.namedItem('type');
    const requestedType = query.get('type');
    if (requestedType && [...typeField.options].some(option => option.value === requestedType)) {
      typeField.value = requestedType;
    }
    form.elements.namedItem('service').value = query.get('service') || '';

    let enquiryText = '';

    function clearErrors() {
      form.querySelectorAll('.field-error').forEach(element => { element.textContent = ''; });
      form.querySelectorAll('[aria-invalid]').forEach(element => element.removeAttribute('aria-invalid'));
    }

    function showError(name, message) {
      const field = form.elements.namedItem(name);
      const error = document.getElementById(`error-${name}`);
      field.setAttribute('aria-invalid', 'true');
      error.textContent = message;
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      clearErrors();
      const values = Object.fromEntries(new FormData(form).entries());
      Object.keys(values).forEach(key => { values[key] = values[key].trim(); });
      const errors = {};

      if (!values.name) errors.name = 'Please tell us who to ask for.';
      if (!values.email) errors.email = 'We need an email address to send a quotation.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = 'That does not look like a valid email address.';
      if (values.phone && !/^[0-9+()\s-]{9,}$/.test(values.phone)) errors.phone = 'Please check the telephone number.';
      if (!values.postcode) errors.postcode = 'The postcode tells us whether we cover the area.';
      if (values.detail.length < 10) errors.detail = 'A sentence or two about the work helps us price it.';

      const result = form.querySelector('[data-draft-result]');
      if (Object.keys(errors).length) {
        result.hidden = true;
        Object.entries(errors).forEach(([name, message]) => showError(name, message));
        form.elements.namedItem(Object.keys(errors)[0]).focus();
        return;
      }

      enquiryText = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Telephone: ${values.phone || 'Not supplied'}`,
        `Postcode: ${values.postcode.toUpperCase()}`,
        `Type of work: ${values.type}`,
        ...(values.service ? [`Service: ${values.service}`] : []),
        '',
        values.detail
      ].join('\n');

      const subject = `Website enquiry: ${values.service || values.type}`;
      const draftLink = form.querySelector('[data-draft-link]');
      draftLink.href = `mailto:info@hawkeselectrical.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryText)}`;
      form.querySelector('[data-copy-status]').textContent = '';
      result.hidden = false;
      draftLink.focus();
    });

    // Clipboard API works on hosted HTTPS sites. A visible text fallback is used
    // when a browser blocks clipboard access for a file opened directly from disk.
    form.querySelector('[data-copy-enquiry]')?.addEventListener('click', async () => {
      const status = form.querySelector('[data-copy-status]');
      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(enquiryText);
        status.textContent = 'Enquiry text copied.';
      } catch {
        status.replaceChildren();
        const label = document.createElement('label');
        label.textContent = 'Select and copy your enquiry:';
        const text = document.createElement('textarea');
        text.value = enquiryText;
        text.readOnly = true;
        text.rows = 7;
        text.style.width = '100%';
        label.append(text);
        status.append(label);
        text.focus();
        text.select();
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });
})();
