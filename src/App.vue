<template>
  <div id="app">
    <h1>Contact Book</h1>
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/add">Add Contact</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script>
export default {};
</script>

<style>
nav {
  margin-bottom: 20px;
}
</style>
