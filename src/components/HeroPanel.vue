<script setup lang="ts">
import { formatNumber } from '../formatters'
import type { MarketPulse } from '../types'

const props = defineProps<{
  pulse: MarketPulse
  lastUpdated: string
  refreshing: boolean
}>()

const emit = defineEmits<{
  (event: 'refresh'): void
}>()
</script>

<template>
  <header class="hero">
    <div class="hero__content">
      <div class="badge">Cố vấn chứng khoán Việt Nam</div>
      <h1>
        Lời khuyên đầu tư theo ngày
        <span> sẵn sàng kết nối API giá & tin tức khi bạn cung cấp</span>
      </h1>
      <p class="lead">
        Bản điều phối tín hiệu trong ngày cho thị trường Việt Nam: lọc ý tưởng, theo dõi watchlist,
        và cập nhật tức thì khi dữ liệu thực được đồng bộ.
      </p>
      <div class="hero__actions">
        <button class="btn btn-primary" :disabled="props.refreshing" @click="emit('refresh')">
          {{ props.refreshing ? 'Đang làm mới...' : 'Làm mới dữ liệu giả lập' }}
        </button>
        <div class="hero__timestamp">
          <div class="label">Cập nhật</div>
          <div class="value">{{ props.lastUpdated }}</div>
        </div>
      </div>
      <div class="disclaimer">
        <span class="pill ghost">Thị trường VN</span>
        <span class="pill ghost">Ngắn hạn & dài hạn</span>
        <span class="pill ghost">Chỉ gợi ý, không auto trade</span>
      </div>
      <div class="hero__stats">
        <div class="stat">
          <div class="label">VNIndex</div>
          <div class="value">
            {{ formatNumber(props.pulse.vnIndex) }}
            <span class="change" :class="props.pulse.change >= 0 ? 'positive' : 'negative'">
              {{ props.pulse.change >= 0 ? '+' : '' }}{{ props.pulse.change }} pts
            </span>
          </div>
        </div>
        <div class="stat">
          <div class="label">Thanh khoản</div>
          <div class="value">{{ formatNumber(props.pulse.turnover) }} tỷ</div>
        </div>
        <div class="stat">
          <div class="label">Biên độ ngày</div>
          <div class="value">{{ props.pulse.intradayRange }}</div>
        </div>
        <div class="stat">
          <div class="label">Tâm lý</div>
          <div class="value">{{ props.pulse.sentiment }}</div>
        </div>
      </div>
    </div>
    <div class="hero__card">
      <div class="card__title">Nhịp thị trường</div>
      <p class="card__text">{{ props.pulse.theme }}</p>
      <p class="card__subtext">{{ props.pulse.note }}</p>
      <div class="breadth">
        <div>
          <div class="label">Tăng</div>
          <div class="value positive">{{ props.pulse.breadth.up }}</div>
        </div>
        <div>
          <div class="label">Giảm</div>
          <div class="value negative">{{ props.pulse.breadth.down }}</div>
        </div>
        <div>
          <div class="label">Đi ngang</div>
          <div class="value">{{ props.pulse.breadth.flat }}</div>
        </div>
      </div>
    </div>
  </header>
</template>
