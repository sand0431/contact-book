<template>
  <div>
    <h2>Edit Contact</h2>
    <ContactForm
      :contactData="contact"
      :isEdit="true"
      @save="updateContact"
    />
  </div>
</template>

<script>
import ContactForm from './ContactForm.vue';

export default {
  components: { ContactForm },
  props: {
    contactId: {
      type: String,
      required: true
    },
    contacts: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      contact: null
    };
  },
  created() {
    // Find the contact by ID and clone it
    const found = this.contacts.find(c => c.id === this.contactId);
    if (found) {
      this.contact = { ...found };
    } else {
      alert('Contact not found!');
    }
  },
  methods: {
    updateContact(updatedContact) {
      // Emit the updated contact back to parent
      this.$emit('update', updatedContact);
    }
  }
};
</script>
