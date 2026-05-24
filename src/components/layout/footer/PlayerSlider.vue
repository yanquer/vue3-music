<template>
  <div class="player-slider">
    <el-slider :show-tooltip="false" :min="0" v-model="currentTime" :max="duration" @change="onSliderChange"
               @input="onSliderInput"/>
  </div>
</template>

<script setup lang="ts">


import {usePlayerStore} from "@/stores/player";
import {toRefs} from "vue";

const {duration, currentTime, onSliderInput, onSliderChange} = toRefs(usePlayerStore());

</script>

<style lang="scss">
.player-slider {
  .el-slider {
    height: 10px;

    .el-slider__runway, .el-slider__bar {
      height: 2px;
      border-radius: 0;
    }
    .el-slider__button-wrapper {
      width: 10px;
      height: 10px;
      top: -10.5px;
      opacity: 0;
      transition-property: opacity;
      transition-duration: 150ms;
    }

    &:hover {
      .el-slider__button-wrapper {
        opacity: 1;
      }


    }

    .el-slider__button {
      width: 8px;
      height: 8px;
      background-color: #34d399;
    }
  }
}
</style>
