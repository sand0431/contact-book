<template>
  <div>
    <h2>Add New Contact</h2>
    <ContactForm
      :contactData="newContact"
      :isEdit="false"
      @save="addContact"
    />
  </div>
</template>

<script>
import ContactForm from '../components/ContactForm.vue';
import { getContacts, saveContacts } from '../utils/localStorage';

export default {
  name: 'AddContactView',
  components: {
    ContactForm,
  },
  data() {
    return {
      newContact: {
        id: Date.now().toString(), // unique ID
        name: '',
        email: '',
        phone: '',
      },
    };
  },
  methods: {
    addContact(contact) {
      const contacts = getContacts();
      contacts.push(contact);
      saveContacts(contacts);
      this.$router.push('/');
    },
  },
};
</script>
