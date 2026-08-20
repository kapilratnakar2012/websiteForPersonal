const GOOGLE_SHEETS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzXtNH6jIk5svNGeaSv4kljW6pLkk7o_XGcwaPl7-2SuAgDjMjJwd18yvRvE59uNhg/exec';
const form = document.querySelector('#project-form');
const status = document.querySelector('#form-status');
const requestedService = new URLSearchParams(window.location.search).get('service');

if (requestedService) {
  const serviceField = form.elements.service;
  const matchingOption = [...serviceField.options].find((option) => option.text === requestedService);
  if (matchingOption) serviceField.value = requestedService;
}

function getFormData() {
  return Object.fromEntries(new FormData(form).entries());
}

function createEmailLink(data) {
  const subject = `Automation enquiry: ${data.service}`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `WhatsApp / phone: ${data.phone}`,
    `Company or project: ${data.company || 'Not provided'}`,
    `Service: ${data.service}`,
    `Preferred contact: ${data.contactMethod}`,
    `Preferred date: ${data.date || 'Flexible'}`,
    `Preferred time: ${data.time || 'Flexible'}`,
    '',
    'Requirements:',
    data.details,
  ].join('\\n');

  return `mailto:kapilratnakar2012@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = getFormData();
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.innerHTML = 'Sending enquiry <span>...</span>';

  if (GOOGLE_SHEETS_ENDPOINT) {
    try {
      const response = await fetch(GOOGLE_SHEETS_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ ...data, phone: data.phone ? "'" + data.phone : '', submittedAt: new Date().toISOString() }),
      });
      if (response.type !== 'opaque' && !response.ok) throw new Error(`Google Sheets responded with ${response.status}`);
      status.textContent = 'Thank you. Your enquiry has been sent.';
      form.reset();
    } catch (error) {
      status.innerHTML = `The Google Sheet could not be reached. <a href="${createEmailLink(data)}">Open the enquiry in email</a>.`;
    }
  } else {
    status.innerHTML = `Google Sheets is not connected yet. <a href="${createEmailLink(data)}">Open the enquiry in email</a>.`;
  }

  submitButton.disabled = false;
  submitButton.innerHTML = 'Send project enquiry <span>↗</span>';
});
