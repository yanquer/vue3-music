<template>
  <SwiperAny
    slides-per-group-auto
    slides-per-view="auto"
    v-bind="swiperOptions"
  >
    <SwiperSlide v-for="item in banners" :key="item.bannerId">
      <img :src="item.pic" class="banner-image" @click="onClick(item)" />
    </SwiperSlide>
  </SwiperAny>
</template>

<script setup lang="ts">
import { Swiper as SwiperComponent, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { onMounted, toRefs } from "vue";
import { usePlayerStore } from "@/stores/player";
import { useCommonStore } from "@/stores/common";
import type { Banner } from "@/models/banner";

const SwiperAny = SwiperComponent as any
const swiperModules = [Navigation]
const swiperOptions = {
  modules: swiperModules,
  navigation: true,
  grabCursor: true,
}
const { banners } = toRefs(useCommonStore())
const { getBanners } = useCommonStore()
onMounted(async () => {
  await getBanners()
})

const { play } = usePlayerStore()

// 处理轮播图点击，歌曲类型轮播图会直接触发播放器播放。
const onClick = (banner: Banner): void => {
  if (banner.targetType === 1) {
    play(banner.targetId)
  }
}
</script>

<style lang="scss" scoped>
.swiper {
  margin-left: -0.625rem;
  margin-right: -0.625rem;

  .swiper-slide {
    width: 100%;
    padding-left: 0.625rem;
    padding-right: 0.625rem;
  }
}

.banner-image {
  border-radius: 0.5rem;
  cursor: pointer;
  object-fit: cover;
  transition-property: all;
  transition-duration: 150ms;
}

.banner-image:hover {
  opacity: 0.8;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
}

@media (min-width: 1024px) {
  .swiper .swiper-slide {
    width: 50%;
  }
}

@media (min-width: 1280px) {
  .swiper .swiper-slide {
    width: 33.333333%;
  }
}

@media (min-width: 1536px) {
  .swiper .swiper-slide {
    width: 25%;
  }
}
</style>
