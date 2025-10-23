<template>
  <div>
    <h4>Expenses</h4>
    <ul class="list-group">
      <ExpenseItem
        v-for="expense in expenses"
        :key="expense.id"
        :expense="expense"
        @delete-expense="$emit('delete-expense', expense.id)"
        @edit-expense="$emit('edit-expense', $event)"
      />
    </ul>
  </div>
</template>

<script>
import ExpenseItem from './ExpenseItem.vue';

export default {
  name: 'ExpenseList',
  props: ['expenses'],
  components: { ExpenseItem },
};
</script>
