<template>
  <div class="cover-play-image" :class="{'aspect-square':!video,'aspect-video':video}">
    <el-image :src="picUrl" :alt="name" class="w-full bg-gray-50 object-cover"/>
    <div class="mask flex justify-center items-center">
      <IconPark :icon="PlayOne"
                theme="filled"
                class="text-white play-icon opacity-0 transition-opacity hover:text-teal-400" :size="50"
                @click="onPlay"/>
    </div>
    <div
        v-if="showPlayCount"
        class="play-count">
      <IconPark :icon="video?Play:Headset" class="mr-1" :size="12"/>
      <text>{{ useNumberFormat(playCount || 0) }}
      </text>
    </div>
  </div>
</template>

<script setup lang="ts">
import {PlayOne, Play, Headset} from '@icon-park/vue-next'
import {useNumberFormat} from "@/utils/number";
import IconPark from "@/components/common/IconPark.vue";

defineProps<{
  picUrl: string
  playCount?: number
  name?: string
  showPlayCount?: boolean
  onPlay?: () => void,
  video?: boolean,
}>()
</script>

<style lang="scss">
.cover-play-image {
  position: relative;
  overflow: hidden;
  border-radius: 0.5rem;
  cursor: pointer;
  transition-property: all;
  transition-duration: 150ms;

  &:hover {
    transform: translateY(-0.25rem);
  }

  .mask {
    position: absolute;
    inset: 0;
    background-color: rgb(0 0 0 / 0);
    transition-property: all;
    transition-duration: 500ms;
  }

  .play-count {
    position: absolute;
    right: 0.25rem;
    bottom: 0.25rem;
    display: flex;
    align-items: center;
    border-radius: 9999px;
    background-color: rgb(0 0 0 / 0.8);
    padding: 0.125rem 0.5rem;
    color: #fff;
    font-size: 0.75rem;
    line-height: 1rem;
    transition-property: all;
    transition-duration: 150ms;
    transform: scale(0.9);
  }

  &:hover {
    .mask {
      background-color: rgb(0 0 0 / 0.5);

      .play-icon {
        opacity: 1;
      }
    }

    .play-count {
      opacity: 0;
    }
  }
}
</style>
