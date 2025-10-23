<template>
  <div>
    <ExpenseForm @add-expense="addExpense" />
    <ExpenseList
      :expenses="expenses"
      @delete-expense="deleteExpense"
      @edit-expense="editExpense"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import ExpenseForm from '../components/ExpenseForm.vue';
import ExpenseList from '../components/ExpenseList.vue';

const expenses = ref([]);

// Add
function addExpense(newExpense) {
  expenses.value.push(newExpense);
  saveToLocal();
}

// Delete
function deleteExpense(id) {
  expenses.value = expenses.value.filter((e) => e.id !== id);
  saveToLocal();
}

// Edit
function editExpense(updated) {
  const index = expenses.value.findIndex((e) => e.id === updated.id);
  if (index !== -1) expenses.value[index] = updated;
  saveToLocal();
}

// Save & Load from Local Storage
function saveToLocal() {
  localStorage.setItem('expenses', JSON.stringify(expenses.value));
}

// Fetch from API or load from storage
onMounted(async () => {
  const local = localStorage.getItem('expenses');
  if (local) {
    expenses.value = JSON.parse(local);
  } else {
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/users');
      expenses.value = res.data.slice(0, 5).map((user) => ({
        id: user.id,
        description: user.name,
        amount: Math.floor(Math.random() * 100),
        category: 'API Expense',
      }));
      saveToLocal();
    } catch (err) {
      console.error(err);
    }
  }
});
</script>
