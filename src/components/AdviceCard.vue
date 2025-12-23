<script setup lang="ts">
import { formatNumber, riskClass } from '../formatters'
import type { Advice } from '../types'

const props = defineProps<{
  advice: Advice
}>()
</script>

<template>
  <article class="card advice">
    <div class="advice__head">
      <div>
        <div class="ticker">{{ props.advice.ticker }}</div>
        <div class="name">{{ props.advice.name }} • {{ props.advice.sector }}</div>
      </div>
      <div class="advice__badges">
        <span class="pill action" :class="`action-${props.advice.action.toLowerCase()}`">
          {{ props.advice.action }}
        </span>
        <span class="pill" :class="riskClass(props.advice.risk)">{{ props.advice.risk }}</span>
      </div>
    </div>

    <div class="advice__pricing">
      <div>
        <div class="label">Giá hiện tại</div>
        <div class="value">{{ formatNumber(props.advice.price) }}</div>
      </div>
      <div>
        <div class="label">Biến động</div>
        <div class="value" :class="props.advice.change >= 0 ? 'positive' : 'negative'">
          {{ props.advice.change >= 0 ? '+' : '' }}{{ props.advice.change }}%
        </div>
      </div>
      <div>
        <div class="label">Upside</div>
        <div class="value highlight">{{ props.advice.upside }}%</div>
      </div>
      <div>
        <div class="label">Mục tiêu</div>
        <div class="value">{{ props.advice.target }}</div>
      </div>
    </div>

    <div class="bar">
      <div class="fill" :style="{ width: `${props.advice.conviction}%` }" />
    </div>

    <div class="advice__meta">
      <span class="chip">{{ props.advice.timeframe }}</span>
      <span class="chip">Xác suất {{ props.advice.conviction }}%</span>
      <span class="chip">SL {{ props.advice.stopLoss }}</span>
      <span class="chip">TP {{ props.advice.takeProfit }}</span>
    </div>

    <p class="advice__thesis">{{ props.advice.thesis }}</p>

    <div class="catalysts">
      <span v-for="cat in props.advice.catalysts" :key="cat" class="pill ghost">
        {{ cat }}
      </span>
    </div>
  </article>
</template>
