<script setup>
import { useTaskStore } from '@/stores/taskStore'

const store = useTaskStore()
</script>

<template>
  <section class="mt-4 pt-3 border-top" aria-label="Company News">
    <h5 class="fw-bold mb-3">Company News</h5>

    <div v-for="item in store.news" :key="item.id" class="card border-0 shadow-sm mb-3" role="article">
      <div class="row g-0">
        <div class="col-12 col-md-5">
          <img
            v-if="item.imageUrl"
            :src="item.imageUrl"
            class="img-fluid rounded-start w-100 h-100"
            style="object-fit: cover;"
            :alt="item.headline"
          />
          <div v-else class="news-img-placeholder rounded-start h-100"></div>
        </div>

        <div class="col-12 col-md-7">
          <div class="card-body">
            <h6 class="card-title fw-bold">{{ item.headline }}</h6>
            <p class="card-text text-muted small">{{ item.summary }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-if="store.news.length === 0" class="text-center text-muted py-3">
      <p class="mb-0">No news available.</p>
    </div>
  </section>
</template>
