<script setup lang="ts">
import { reactive } from 'vue'

import type { WatchItem } from '../types'

const props = defineProps<{
  items: WatchItem[]
}>()

const emit = defineEmits<{
  (event: 'add', payload: Omit<WatchItem, 'focus'> & { focus?: string }): void
}>()

const newItem = reactive({
  ticker: '',
  entry: '',
  note: '',
  focus: 'Tùy chỉnh'
})

const submit = () => {
  if (!newItem.ticker.trim()) return
  emit('add', { ...newItem })
  newItem.ticker = ''
  newItem.entry = ''
  newItem.note = ''
  newItem.focus = 'Tùy chỉnh'
}
</script>

<template>
  <article class="card">
    <div class="card__title">Watchlist</div>
    <div class="watchlist">
      <div class="watch-form">
        <input v-model="newItem.ticker" placeholder="Mã (VD: VCB)" />
        <input v-model="newItem.entry" placeholder="Giá kỳ vọng" />
        <input v-model="newItem.note" placeholder="Ghi chú" />
        <button class="btn btn-ghost" @click="submit">Thêm</button>
      </div>
      <div class="watch-items">
        <div v-for="item in props.items" :key="item.ticker" class="watch-item">
          <div>
            <div class="ticker">{{ item.ticker }}</div>
            <div class="note">{{ item.note }}</div>
          </div>
          <div class="pill">{{ item.entry }}</div>
          <div class="focus">{{ item.focus }}</div>
        </div>
      </div>
    </div>
  </article>
</template>
