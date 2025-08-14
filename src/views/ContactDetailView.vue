<template>
  <div v-if="contact">
    <h1>Contact Details</h1>
    <p><strong>First Name:</strong> {{ contact.firstName }}</p>
    <p><strong>Last Name:</strong> {{ contact.lastName }}</p>
    <p><strong>Email:</strong> {{ contact.email }}</p>
  </div>
  <div v-else>
    <p>Contact not found.</p>
  </div>
</template>

<script>
import { getContactById } from '../utils/localStorage';

export default {
  props: ['id'],
  data() {
    return { contact: null };
  },
  created() {
    this.contact = getContactById(this.id);
  }
};
</script>
