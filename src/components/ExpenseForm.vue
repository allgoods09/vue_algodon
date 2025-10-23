<template>
  <div class="card mb-4">
    <div class="card-body">
      <h5>Add Expense</h5>
      <form @submit.prevent="submitForm" class="row g-3">
        <div class="col-md-4">
          <input
            v-model="expense.description"
            type="text"
            class="form-control"
            placeholder="Description"
            required
          />
        </div>
        <div class="col-md-3">
          <input
            v-model.number="expense.amount"
            type="number"
            class="form-control"
            placeholder="Amount"
            required
          />
        </div>
        <div class="col-md-3">
          <select v-model="expense.category" class="form-select">
            <option>Food</option>
            <option>Transport</option>
            <option>Entertainment</option>
            <option>Utilities</option>
          </select>
        </div>
        <div class="col-md-2">
          <button class="btn btn-success w-100">Add</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ExpenseForm',
  data() {
    return {
      expense: {
        description: '',
        amount: null,
        category: 'Food',
      },
    };
  },
  methods: {
    submitForm() {
      if (!this.expense.description || !this.expense.amount) return;
      this.$emit('add-expense', { ...this.expense, id: Date.now() });
      this.expense = { description: '', amount: null, category: 'Food' };
    },
  },
};
</script>
