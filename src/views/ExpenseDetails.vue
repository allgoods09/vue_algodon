<template>
  <div class="card p-3">
    <h3>Expense Details</h3>
    <p><strong>ID:</strong> {{ id }}</p>
    <p><strong>Description:</strong> Example Expense</p>
    <p><strong>Category:</strong> Food</p>
    <router-link to="/" class="btn btn-primary">Back</router-link>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
const id = route.params.id;
</script>
