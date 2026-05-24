<template>
  <div class="flex items-center justify-between drag h-14">
    <div class="flex items-center pl-5">
      <IconPark :icon="Left" :size="iconSize" :stroke-width="2" class="icon-button" @click="router.back()"/>
      <IconPark :icon="Right" :size="iconSize" :stroke-width="2" class="icon-button"/>
      <div class="search no-drag ml-2">
        <SearchPop/>
      </div>
    </div>
    <div class="flex items-center mr-5">
      <UserInfo />
      <IconPark :icon="Mail" :stroke-width="2" class="icon-button"/>
      <IconPark :icon="Platte" :stroke-width="2" class="icon-button" @click="changeThemeMode"/>
      <IconPark :icon="HamburgerButton" :stroke-width="2" class="icon-button"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import {HamburgerButton, Left, Mail, Platte, Right, Search} from '@icon-park/vue-next'
import {useRouter} from "vue-router";
import IconPark from "@/components/common/IconPark.vue";
import UserInfo from "@/components/layout/header/UserInfo.vue";
import {useSearchStore} from "@/stores/search";
import {storeToRefs} from "pinia";
import SearchPop from "@/components/layout/header/SearchPop.vue";
import {ref} from "vue";

const iconSize = 22;

const router = useRouter();

const {showSearchView, searchKeyword} = storeToRefs(useSearchStore())

const mode = ref(false)

const changeThemeMode = () => {
  window.document.documentElement.setAttribute('data-theme', mode.value ? 'dark' : 'light')

  mode.value = !mode.value;
}

</script>
<style lang="scss" scoped>
.search {
  font-size: 0.75rem;
  line-height: 1rem;

  :deep(.el-input__inner) {
    border-radius: 9999px;
    background-color: #f1f5f9;
    font-size: 0.75rem;
    line-height: 1rem;
  }
}

.icon-button {
  padding: 0.5rem;
  cursor: pointer;
}

.icon-button:hover {
  color: #34d399;
}

@media (prefers-color-scheme: dark) {
  .search {
    :deep(.el-input__inner) {
      background-color: #1c1917;
    }
  }
}
</style>
