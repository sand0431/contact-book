<template>
  <ul>
    <li v-for="(contact, index) in contacts" :key="contact.id || index">
      <router-link :to="'/edit/' + contact.id">
        {{ displayName(contact) }}
      </router-link>
      <button @click="$emit('delete-contact', contact.id)">Delete</button>
    </li>
    <li v-if="contacts.length === 0">No contacts available</li>
  </ul>
</template>

<script>
export default {
  props: {
    contacts: {
      type: Array,
      required: true
    }
  },
  methods: {
    displayName(contact) {
      if (contact.firstName && contact.lastName) {
        return `${contact.firstName} ${contact.lastName}`;
      } else if (contact.email) {
        return contact.email;
      } else {
        return 'No Name';
      }
    }
  }
};
</script>

<style>
li {
  display: flex;
  align-items: center;
  gap: 10px; /* space between link and button */
  margin-bottom: 5px;
}

button {
  padding: 2px 6px;
  font-size: 0.9rem;
  cursor: pointer;
}
</style>
