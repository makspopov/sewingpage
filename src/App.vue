<script setup lang="ts">
import { ref } from 'vue';
import Menubar from 'primevue/menubar';
const items = ref([
  { label: 'Обо мне', icon: 'pi pi-user', route: '/' },
  { label: 'Сделать заказ', icon: 'pi pi-shopping-cart', route: '/order' }
]);
</script>

<template>
  <Menubar :model="items" class="custom-menu">
    <template #start>
      <span class="site-title">МАРИНА ШЬЕТ</span>
    </template>
    <template #item="{ item, props }">
      <router-link v-if="item.route" :to="item.route" v-bind="props.action">
        <span :class="item.icon" class="mr-2" />
        <span>{{ item.label }}</span>
      </router-link>
    </template>
  </Menubar>
  <main class="content-container">
    <router-view />
  </main>
</template>

<style scoped>
.site-title {
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--p-primary-color);
  margin-right: 2rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

:deep(.p-menubar-root-list) {
  flex: 1;
  justify-content: center;
  gap: 1.5rem;
}

.layout-wrapper {
  min-height: 100vh;
  background-color: var(--p-surface-50);
}

.custom-menu {
  margin-bottom: 2rem;
  border-radius: 0;
  border: none;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: center;
  padding: 0.5rem 2rem;
}

.content-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}
</style>
