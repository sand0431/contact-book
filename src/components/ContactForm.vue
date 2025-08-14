<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label>First Name:</label>
      <input v-model="form.firstName" required />
    </div>
    <div>
      <label>Last Name:</label>
      <input v-model="form.lastName" required />
    </div>
    <div>
      <label>Email:</label>
      <input v-model="form.email" type="email" />
    </div>
    <button type="submit">{{ isEdit ? 'Update' : 'Add' }} Contact</button>
  </form>
</template>

<script>
export default {
  props: {
    contactData: {
      type: Object,
      default: null
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      form: this.contactData
        ? { ...this.contactData }
        : { firstName: '', lastName: '', email: '', id: Date.now().toString() }
    };
  },
  methods: {
    handleSubmit() {
      if (!(this.form.firstName || '').trim() || !(this.form.lastName || '').trim()) {
        alert('First Name and Last Name are required!');
        return;
      }
      this.$emit('save', this.form);
    }
  }
};
</script>
