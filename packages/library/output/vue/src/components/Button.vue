<template>
  <button class="universal-btn button"><slot /></button>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "button",

  props: [],
});
</script>

<style scoped>
.button {
  padding: 10px 20px;
  border-radius: var(--radius, 8px);
  background-color: var(--primary, #000);
  color: white;
  border: none;
  cursor: pointer;
}
</style>