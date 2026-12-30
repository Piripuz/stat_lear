<script setup lang="ts">
import { computed } from 'vue'
import { useNav } from '@slidev/client'
import Link from '@slidev/client/builtin/Link.vue'
import type { SlideInfoBase } from '@slidev/types'

interface Chapter {
  title: string
  start: number
  pages: number[]
}

const nav = useNav()

const chapters = computed<Chapter[]>(() => {
  const result: Chapter[] = []
  let current: Chapter | undefined

  nav.slides.value.forEach((slide, index) => {
    const page = index + 1
    const section = (slide.meta?.slide as SlideInfoBase | undefined)?.frontmatter?.section

    if (typeof section === 'string' && section && section !== current?.title) {
      current = { title: section, start: page, pages: [] }
      result.push(current)
    }

    current?.pages.push(page)
  })

  return result
})

const currentChapter = computed(() =>
  chapters.value.find(chapter => chapter.pages.includes(nav.currentPage.value)),
)

const hiddenLayouts = ['intro', 'intro-image', 'intro-image-right', 'section', 'cover', 'statement', 'full']

const showBar = computed(() =>
  nav.currentPage.value > 1
  && !hiddenLayouts.includes(nav.currentLayout.value)
  && chapters.value.length > 0,
)
</script>

<template>
  <nav v-if="showBar" class="chapter-bar">
    <Link
      v-for="chapter in chapters"
      :key="chapter.start"
      :to="chapter.start"
      class="chapter-item"
      :class="{ active: chapter === currentChapter }"
    >
      {{ chapter.title }}
    </Link>
  </nav>
</template>

<style scoped>
.chapter-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0;
  padding: 0.35rem 1rem;
  font-size: 0.8rem;
  line-height: 1.2;
  color: inherit;
  border-bottom: 1px solid rgb(128 128 128 / 0.25);
  pointer-events: auto;
}

.chapter-item {
  flex: 1;
  text-align: center;
  padding: 0.25rem 0.6rem;
  color: inherit;
  text-decoration: none;
  border: none;
  opacity: 0.35;
  transition: opacity 0.2s ease;
}

.chapter-item:hover,
.chapter-item:focus-visible {
  opacity: 0.75;
}

.chapter-item.active {
  opacity: 1;
  font-weight: 600;
}
</style>
