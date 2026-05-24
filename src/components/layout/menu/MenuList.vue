<template>
  <ElScrollbar>
    <div class="mt-10 pl-6 pr-6 space-y-1.5" v-for="menuItem in menus">
      <div class="menu-title text-main">{{ menuItem.name }}</div>
      <div
          class="menu-item hover-bg-main text-main"
          v-for="menu in menuItem.menus"
          :key="menu.key"
          :class="{ 'active': currentKey === menu.key }"
          @click="click(menu)"
      >
        <IconPark :icon="menu.icon" size="18" :theme="menu.theme"/>
        <span class="ml-1">{{ menu.name }}</span>
      </div>
    </div>
  </ElScrollbar>
</template>

<script setup lang="ts">


import {useMenu} from "@/components/layout/menu/useMenu";
import IconPark from "@/components/common/IconPark.vue";

const {menus, currentKey, click} = useMenu()

</script>


<style lang="scss" scoped>
.menu-title {
  padding-right: 1rem;
  padding-bottom: 0.5rem;
  padding-left: 1rem;
  font-size: 0.75rem;
  line-height: 1rem;
}

.menu-item {
  display: flex;
  align-items: center;
  border-radius: 0.25rem;
  padding: 0.375rem 1rem;
  cursor: pointer;
  font-size: 0.875rem;
  line-height: 1.25rem;
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-duration: 150ms;
}

.active {
  background-image: linear-gradient(to right, #2dd4bf, #34d399);
  color: #f8fafc;
  cursor: default;
}
</style>
