<script setup lang="ts">
import { computed } from 'vue'
import { journalPosts } from '../content/journal'
import type { Locale } from '../content/site'
import { siteLinks } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'
import NotebookIllustration from './NotebookIllustration.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
const posts = [...journalPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
</script>

<template>
  <section
    id="journal"
    class="section journal-section"
    :class="{ 'has-posts': posts.length > 0 }"
    aria-labelledby="journal-title"
  >
    <div class="wrap journal-layout">
      <div class="journal-heading">
        <h2 id="journal-title">{{ text.journalTitle }}</h2>
        <p>{{ text.journalBody }}</p>
        <NotebookIllustration class="journal-illustration" />
      </div>
      <div v-if="posts.length" class="journal-list">
        <a
          v-for="post in posts"
          :key="post.slug"
          class="journal-item"
          :href="`#journal/${encodeURIComponent(post.slug)}`"
          ><time :datetime="post.publishedAt">{{ post.publishedAt }}</time>
          <h3>{{ post.title[locale] }}</h3>
          <p>{{ post.summary[locale] }}</p>
          <ArrowIcon /></a
        >
      </div>
      <div v-else class="journal-empty">
        <span class="empty-index">{{ text.noteCount }} <span>00</span></span>
        <div>
          <h3>{{ text.noPosts }}</h3>
          <p>{{ text.noPostsBody }}</p>
          <a class="text-link" :href="siteLinks.github" target="_blank" rel="noopener noreferrer"
            >{{ text.viewGithub }}<ArrowIcon /></a
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.journal-illustration {
  margin-top: auto;
  padding-top: 24px;
}
.has-posts .journal-illustration {
  margin-top: 48px;
}
@media (max-width: 760px) {
  .journal-illustration {
    margin-top: 24px;
    padding-top: 0;
  }
}
</style>
