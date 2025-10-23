<template>
  <li
    class="list-group-item d-flex justify-content-between align-items-center"
    :class="itemClasses"
  >
    <div>
      <strong>{{ expense.description }}</strong> - ${{ expense.amount }}
      <span class="badge bg-secondary ms-2">{{ expense.category }}</span>
    </div>
    <div>
      <button class="btn btn-sm btn-warning me-2" @click="startEdit">Edit</button>
      <button class="btn btn-sm btn-danger" @click="$emit('delete-expense', expense.id)">Delete</button>
    </div>
  </li>

  <!-- Edit Modal -->
  <div v-if="editing" class="mt-2">
    <input v-model="editExpense.description" class="form-control mb-2" />
    <input v-model.number="editExpense.amount" class="form-control mb-2" type="number" />
    <select v-model="editExpense.category" class="form-select mb-2">
      <option>Food</option>
      <option>Transport</option>
      <option>Entertainment</option>
      <option>Utilities</option>
    </select>
    <button class="btn btn-success btn-sm me-2" @click="saveEdit">Save</button>
    <button class="btn btn-secondary btn-sm" @click="cancelEdit">Cancel</button>
  </div>
</template>

<script>
export default {
  name: 'ExpenseItem',
  props: ['expense'],
  data() {
    return {
      editing: false,
      editExpense: { ...this.expense },
    };
  },
  computed: {
    itemClasses() {
      return {
        'list-group-item-success': this.expense.amount < 50,
        'list-group-item-danger': this.expense.amount >= 50,
      };
    },
  },
  methods: {
    startEdit() {
      this.editing = true;
      this.editExpense = { ...this.expense };
    },
    saveEdit() {
      this.$emit('edit-expense', this.editExpense);
      this.editing = false;
    },
    cancelEdit() {
      this.editing = false;
    },
  },
};
</script>
