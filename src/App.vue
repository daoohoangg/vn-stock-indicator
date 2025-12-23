<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'

import { formatDateTime } from './formatters'
import {
  adviceList as seedAdvices,
  dailySchedule,
  integrationNotes,
  marketPulse as seedPulse,
  newsItems as seedNews,
  watchlist as seedWatchlist
} from './mockData'
import AdviceCard from './components/AdviceCard.vue'
import HeroPanel from './components/HeroPanel.vue'
import IntegrationPanel from './components/IntegrationPanel.vue'
import NewsCard from './components/NewsCard.vue'
import WatchlistPanel from './components/WatchlistPanel.vue'
import { getMarketPulse, getNewsFeed, getRecommendations } from './services/api'
import type { Advice, FilterState, MarketPulse, NewsItem, WatchItem } from './types'

const pulse = ref<MarketPulse>(seedPulse)
const advices = ref<Advice[]>([...seedAdvices])
const news = ref<NewsItem[]>([...seedNews])
const watch = ref<WatchItem[]>([...seedWatchlist])

const lastUpdated = ref(formatDateTime(new Date()))
const refreshing = ref(false)

const filters = reactive<FilterState>({
  search: '',
  sector: '',
  risk: '',
  timeframe: ''
})

const sectors = computed(() => [...new Set(advices.value.map((item) => item.sector))])

const filteredAdvices = computed(() =>
  advices.value
    .filter((item) =>
      filters.search
        ? `${item.ticker} ${item.name}`.toLowerCase().includes(filters.search.toLowerCase())
        : true
    )
    .filter((item) => (filters.sector ? item.sector === filters.sector : true))
    .filter((item) => (filters.risk ? item.risk === filters.risk : true))
    .filter((item) => (filters.timeframe ? item.timeframe === filters.timeframe : true))
)

const topConviction = computed(() =>
  [...filteredAdvices.value].sort((a, b) => b.conviction - a.conviction).slice(0, 3)
)

const averageUpside = computed(() => {
  if (!filteredAdvices.value.length) return 0
  const total = filteredAdvices.value.reduce((sum, item) => sum + item.upside, 0)
  return Math.round(total / filteredAdvices.value.length)
})

const addWatch = (payload: { ticker: string; entry: string; note: string; focus?: string }) => {
  const ticker = payload.ticker.trim().toUpperCase()
  if (!ticker) return
  watch.value.unshift({
    ticker,
    entry: payload.entry || '--',
    note: payload.note || 'Theo dõi',
    focus: payload.focus || 'Tùy chỉnh'
  })
}

const refreshData = async () => {
  refreshing.value = true
  try {
    const [recData, newsFeed, pulseData] = await Promise.all([
      getRecommendations(),
      getNewsFeed(),
      getMarketPulse()
    ])
    advices.value = recData
    news.value = newsFeed
    pulse.value = pulseData
    lastUpdated.value = formatDateTime(new Date())
  } finally {
    refreshing.value = false
  }
}

onMounted(() => refreshData())
</script>

<template>
  <div class="page">
    <HeroPanel :pulse="pulse" :last-updated="lastUpdated" :refreshing="refreshing" @refresh="refreshData" />

    <section class="panel-grid">
      <WatchlistPanel :items="watch" @add="addWatch" />

      <article class="card">
        <div class="card__title">Bộ lọc khuyến nghị</div>
        <div class="filters">
          <input v-model="filters.search" placeholder="Tìm mã / tên..." />
          <select v-model="filters.sector">
            <option value="">Ngành</option>
            <option v-for="sector in sectors" :key="sector" :value="sector">
              {{ sector }}
            </option>
          </select>
          <select v-model="filters.risk">
            <option value="">Rủi ro</option>
            <option value="Thấp">Thấp</option>
            <option value="Trung bình">Trung bình</option>
            <option value="Cao">Cao</option>
          </select>
          <select v-model="filters.timeframe">
            <option value="">Khung thời gian</option>
            <option value="Trong ngày">Trong ngày</option>
            <option value="1-2 tuần">1-2 tuần</option>
            <option value="1-3 tháng">1-3 tháng</option>
          </select>
        </div>
        <div class="filter-summary">
          <div>
            {{ filteredAdvices.length }} mã phù hợp • Upside bình quân
            <span class="highlight">{{ averageUpside }}%</span>
          </div>
          <div class="chips">
            <span v-for="item in topConviction" :key="item.ticker" class="chip">
              {{ item.ticker }} {{ item.upside }}%
            </span>
          </div>
        </div>
      </article>
    </section>

    <section class="section">
      <div class="section__head">
        <div>
          <p class="eyebrow">Lời khuyên theo ngày</p>
          <h2>Đề xuất ưu tiên</h2>
        </div>
        <p class="section__hint">
          Khi có API, đổ dữ liệu vào adviceList và gọi nút “Làm mới dữ liệu” để cập nhật tức thì.
        </p>
      </div>
      <div class="advice-grid">
        <AdviceCard v-for="advice in filteredAdvices" :key="advice.ticker" :advice="advice" />
      </div>
    </section>

    <section class="section">
      <div class="section__head">
        <div>
          <p class="eyebrow">Tin tức</p>
          <h2>Dòng tin cần chú ý</h2>
        </div>
        <p class="section__hint">Kết nối API tin tức và map vào newsItems để hiển thị tác động.</p>
      </div>
      <div class="news-grid">
        <NewsCard v-for="item in news" :key="item.title" :news="item" />
      </div>
    </section>

    <IntegrationPanel :notes="integrationNotes" :schedule="dailySchedule" />
  </div>
</template>
