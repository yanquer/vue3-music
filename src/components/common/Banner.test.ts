// Banner 组件测试：验证轮播渲染、初始化拉取和歌曲轮播点击播放行为。
import { mount, type VueWrapper } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick, type PropType } from 'vue'
import Banner from './Banner.vue'

const storeMocks = vi.hoisted(() => ({
  banners: [
    {
      pic: 'https://example.com/song.png',
      targetId: 101,
      targetType: 1,
      typeTitle: 'song',
      bannerId: 1,
    },
    {
      pic: 'https://example.com/activity.png',
      targetId: 202,
      targetType: 10,
      typeTitle: 'activity',
      bannerId: 2,
    },
  ],
  getBanners: vi.fn(async () => undefined),
  play: vi.fn(),
}))

vi.mock('@/stores/common', async () => {
  const { reactive } = await import('vue')

  return {
    useCommonStore: () => reactive({
      banners: storeMocks.banners,
      getBanners: storeMocks.getBanners,
    }),
  }
})

vi.mock('@/stores/player', () => ({
  usePlayerStore: () => ({
    play: storeMocks.play,
  }),
}))

const SwiperStub = defineComponent({
  name: 'Swiper',
  props: {
    modules: {
      type: Array as PropType<unknown[]>,
      default: () => [],
    },
    navigation: Boolean,
    grabCursor: Boolean,
  },
  template: '<div data-testid="swiper"><slot /></div>',
})

const SwiperSlideStub = defineComponent({
  name: 'SwiperSlide',
  template: '<div data-testid="swiper-slide"><slot /></div>',
})

// 挂载 Banner 组件，并替换 Swiper 为轻量测试桩，避免测试依赖浏览器轮播实现。
function mountBanner(): VueWrapper {
  return mount(Banner, {
    global: {
      stubs: {
        SwiperAny: SwiperStub,
        SwiperSlide: SwiperSlideStub,
      },
    },
  })
}

describe('Banner', () => {
  beforeEach(() => {
    storeMocks.getBanners.mockClear()
    storeMocks.play.mockClear()
  })

  it('渲染轮播图并在挂载时拉取 banner 数据', async () => {
    const wrapper = mountBanner()
    await nextTick()

    expect(storeMocks.getBanners).toHaveBeenCalledTimes(1)
    expect(wrapper.find('[data-testid="swiper"]').exists()).toBe(true)
    expect(wrapper.findAll('[data-testid="swiper-slide"]')).toHaveLength(2)

    const images = wrapper.findAll('img.banner-image')
    expect(images).toHaveLength(2)
    expect(images[0].attributes('src')).toBe('https://example.com/song.png')
  })

  it('点击歌曲类型 banner 时调用播放器播放', async () => {
    const wrapper = mountBanner()
    const images = wrapper.findAll('img.banner-image')

    await images[0].trigger('click')
    await images[1].trigger('click')

    expect(storeMocks.play).toHaveBeenCalledTimes(1)
    expect(storeMocks.play).toHaveBeenCalledWith(101)
  })
})
