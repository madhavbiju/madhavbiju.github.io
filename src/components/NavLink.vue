<script setup>
// Label defaults to the path ("/about" → "About"); pass text in the slot for anything else, e.g. "/".
defineProps({ to: { type: String, required: true } })
</script>

<template>
  <RouterLink class="nav" :to="to"><slot>{{ to.charAt(1).toUpperCase() + to.slice(2) }}</slot></RouterLink>
</template>
