<script setup lang="ts">
import AppSection from '../../components/section/AppSection.vue'
import ChannelChart from './components/ChannelChart.vue'

const bars = [62, 48, 80, 56, 74, 92, 68]
</script>

<template>
  <AppSection title="近 7 日渠道表现" eyebrow="趋势分析" compact>
    <ChannelChart :bars="bars" />
  </AppSection>
</template>
