<template>
  <div>
    <input 
      v-model="search" 
      placeholder="Search by first or last name" 
      class="search-input"
    />
    <ContactList 
      :contacts="filteredContacts" 
      @delete-contact="deleteContact"
    />
  </div>
</template>

<script>
import ContactList from '../components/ContactList.vue';

export default {
  components: { ContactList },
  data() {
    return {
      contacts: [],
      search: ''
    };
  },
  computed: {
    filteredContacts() {
      return this.contacts
        .filter(c => 
          c.firstName.toLowerCase().includes(this.search.toLowerCase()) || 
          c.lastName.toLowerCase().includes(this.search.toLowerCase())
        )
        .sort((a, b) => a.lastName.localeCompare(b.lastName));
    }
  },
  mounted() {
    const stored = JSON.parse(localStorage.getItem('contacts') || '[]');
    this.contacts = stored.filter(c => c.firstName && c.lastName);
    localStorage.setItem('contacts', JSON.stringify(this.contacts));
  },
  methods: {
    deleteContact(id) {
      this.contacts = this.contacts.filter(c => c.id !== id);
      localStorage.setItem('contacts', JSON.stringify(this.contacts));
    }
  }
};
</script>

<style>
.search-input {
  margin-bottom: 15px;
  padding: 5px;
  width: 100%;
  max-width: 400px;
}
</style>
