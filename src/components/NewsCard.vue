<script setup lang="ts">
import { toneClass } from '../formatters'
import type { NewsItem } from '../types'

const props = defineProps<{
  news: NewsItem
}>()
</script>

<template>
  <article class="card news">
    <div class="news__meta">
      <span class="pill" :class="toneClass(props.news.tone)">{{ props.news.impact }}</span>
      <span class="time">{{ props.news.time }}</span>
    </div>
    <h3>{{ props.news.title }}</h3>
    <p class="news__summary">{{ props.news.summary }}</p>
    <div class="news__footer">
      <span class="source">{{ props.news.source }}</span>
    </div>
  </article>
</template>
