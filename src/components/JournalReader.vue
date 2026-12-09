<script setup lang="ts">
import { computed } from 'vue'
import type { JournalPost } from '../content/journal'
import type { Locale } from '../content/site'
import { messages } from '../i18n/copy'
import ArrowIcon from './ArrowIcon.vue'

const props = defineProps<{ locale: Locale; post?: JournalPost }>()
const text = computed(() => messages[props.locale])
</script>

<template>
  <main id="top" class="reader-main">
    <article class="wrap reader">
      <a class="text-link" href="#journal"><ArrowIcon direction="left" />{{ text.backNotes }}</a
      ><template v-if="post"
        ><time :datetime="post.publishedAt">{{ post.publishedAt }}</time>
        <h1 tabindex="-1">{{ post.title[locale] }}</h1>
        <p class="reader-summary">{{ post.summary[locale] }}</p>
        <div class="reader-content">
          <template v-for="(block, index) in post.content[locale]" :key="index"
            ><p v-if="block.type === 'paragraph'">{{ block.text }}</p>
            <component :is="`h${block.level}`" v-else-if="block.type === 'heading'">{{
              block.text
            }}</component>
            <pre
              v-else-if="block.type === 'code'"
            ><code :class="'language-' + block.language">{{ block.code }}</code></pre>
            <component :is="block.ordered ? 'ol' : 'ul'" v-else-if="block.type === 'list'"
              ><li v-for="(item, itemIndex) in block.items" :key="itemIndex">
                {{ item }}
              </li></component
            ></template
          >
        </div></template
      ><template v-else
        ><h1 tabindex="-1">{{ text.notFound }}</h1>
        <p>{{ text.notFoundBody }}</p></template
      >
    </article>
  </main>
</template>
