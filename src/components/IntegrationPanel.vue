<script setup lang="ts">
import type { IntegrationNote, ScheduleSlot } from '../types'

const props = defineProps<{
  notes: IntegrationNote[]
  schedule: ScheduleSlot[]
}>()
</script>

<template>
  <section class="section integration">
    <div>
      <p class="eyebrow">Luồng cập nhật</p>
      <h2>Kế hoạch đồng bộ dữ liệu thực</h2>
      <p class="section__hint">
        Sẵn sàng kết nối API giá & tin tức. Gán dữ liệu vào adviceList, newsItems và gọi refresh để
        hiển thị.
      </p>
    </div>
    <div class="integration__content">
      <div class="integration__notes">
        <div v-for="note in props.notes" :key="note.title" class="card integration__card">
          <div class="card__title">{{ note.title }}</div>
          <p class="card__text">{{ note.detail }}</p>
        </div>
      </div>
      <div class="card integration__timeline">
        <div class="card__title">Nhịp cập nhật trong ngày</div>
        <div class="timeline">
          <div v-for="slot in props.schedule" :key="slot.time" class="timeline__item">
            <div class="time">{{ slot.time }}</div>
            <div class="action">{{ slot.action }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
