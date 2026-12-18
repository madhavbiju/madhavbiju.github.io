<script setup>
defineProps({ to: String })
</script>

<template>
  <RouterLink class="nav" :to="to">{{ to[1].toUpperCase() + to.slice(2) }}</RouterLink>
</template>
