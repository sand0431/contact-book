export function getContacts() {
  return JSON.parse(localStorage.getItem('contacts') || '[]');
}

export function saveContacts(contacts) {
  localStorage.setItem('contacts', JSON.stringify(contacts));
}

export function getContactById(id) {
  return getContacts().find(c => c.id == id);
}
