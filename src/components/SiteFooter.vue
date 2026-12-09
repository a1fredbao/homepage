<script setup lang="ts">
import { computed } from 'vue'
import { type Locale, siteLinks } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'

const props = defineProps<{ locale: Locale }>()
const text = computed(() => messages[props.locale])
const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="closing site-footer">
    <div class="wrap footer-inner">
      <div class="footer-opening">
        <h2>{{ text.contactTitle }}</h2>
        <a
          class="contact-arrow"
          :href="siteLinks.email"
          :aria-label="locale === 'zh' ? '给 Alfred Bao 发邮件' : 'Email Alfred Bao'"
          ><ArrowIcon /></a
        >
      </div>
      <div class="footer-directory">
        <p class="footer-intro">
          {{ text.contactBody }}<br><a class="text-link" :href="siteLinks.email">me@alfredbao.cn</a>
        </p>
        <div class="footer-links">
          <h3>{{ text.elsewhere }}</h3>
          <a :href="siteLinks.github" target="_blank" rel="noopener noreferrer"
            >GitHub<ArrowIcon /></a
          ><a :href="siteLinks.x" target="_blank" rel="noopener noreferrer">X<ArrowIcon /></a
          ><a :href="siteLinks.bilibili" target="_blank" rel="noopener noreferrer"
            >Bilibili<ArrowIcon /></a
          >
        </div>
        <div class="footer-links">
          <h3>{{ text.utilities }}</h3>
          <a :href="siteLinks.fileShare" target="_blank" rel="noopener noreferrer"
            >{{ text.fileShare }}<ArrowIcon /></a
          ><a :href="siteLinks.imageHosting" target="_blank" rel="noopener noreferrer"
            >{{ text.imageHosting }}<ArrowIcon /></a
          ><a :href="siteLinks.clipboard" target="_blank" rel="noopener noreferrer"
            >{{ text.clipboard }}<ArrowIcon /></a
          >
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ year }} Alfred Bao</span><span>{{ text.footer }}</span
        ><a :href="siteLinks.homepageRepository" target="_blank" rel="noopener noreferrer"
          >{{ text.source }}<ArrowIcon /></a
        ><a href="#top">{{ text.top }}<ArrowIcon /></a>
      </div>
    </div>
  </footer>
</template>
