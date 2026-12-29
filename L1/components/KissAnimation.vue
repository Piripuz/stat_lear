<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

const MORPH_MS = 1100

const { $clicks, $scale } = useSlideContext()
const active = computed(() => $clicks.value >= 1)
const phase = ref<'idle' | 'morph' | 'expand'>('idle')

const originalRef = ref<HTMLElement>()
const showRef = ref<HTMLElement>()
let animations: Animation[] = []

async function runMorph() {
  await nextTick()
  if (!active.value)
    return
  phase.value = 'morph'

  const sources = originalRef.value?.querySelectorAll<HTMLElement>('.kiss-src-letter')
  const targets = showRef.value?.querySelectorAll<HTMLElement>('.kiss-letter')
  if (!sources || !targets)
    return

  const scaleCorrection = $scale.value || 1
  const running: Animation[] = []

  targets.forEach((target, i) => {
    const source = sources[i]
    if (!source)
      return

    const sourceRect = source.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const ratio = sourceRect.width / targetRect.width
    const dx = (sourceRect.left - targetRect.left) / scaleCorrection
    const dy = (sourceRect.top - targetRect.top) / scaleCorrection

    const animation = target.animate(
      [
        {
          transform: `translate(${dx}px, ${dy}px) scale(${ratio})`,
          transformOrigin: 'top left',
        },
        {
          transform: 'translate(0, 0) scale(1)',
          transformOrigin: 'top left',
        },
      ],
      {
        duration: MORPH_MS,
        easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        fill: 'both',
      },
    )
    running.push(animation)
  })

  animations = running

  try {
    await Promise.all(running.map(animation => animation.finished))
  }
  catch {
    return
  }

  if (!active.value)
    return

  running.forEach(animation => animation.cancel())
  if (animations === running)
    animations = []
  phase.value = 'expand'
}

watch(active, (isActive) => {
  if (isActive) {
    runMorph()
  }
  else {
    animations.forEach(animation => animation.cancel())
    animations = []
    phase.value = 'idle'
  }
})

onBeforeUnmount(() => {
  animations.forEach(animation => animation.cancel())
})
</script>

<template>
  <div class="kiss-transition" :class="{ 'kiss-active': active }">
    <div ref="originalRef" class="kiss-original" v-click.hide="1">
      <h1>Using LLMs in Python</h1>
      <ul>
        <li>LLMs speak Python extremely well.</li>
        <li>Its readability favours easy comprehension of generated code, and of what is unneeded</li>
        <li>
    <strong>Advice:</strong> LLMs (and, in particular, a trial-and-error methodology) tend to overcomplicate things.
          Make sure to adhere to the <span class="kiss-inline"><span class="kiss-src-letter">K</span><span class="kiss-src-letter">I</span><span class="kiss-src-letter">S</span><span class="kiss-src-letter">S</span></span> principle/Occam's razor
        </li>
      </ul>
    </div>

    <div
      ref="showRef"
      class="kiss-show"
      :class="{ 'is-active': active, 'is-expanded': phase === 'expand' }"
    >
      <div class="kiss-stack">
        <div class="kiss-row" style="--i: 0"><span class="kiss-letter">K</span><span class="kiss-word">Keep</span></div>
        <div class="kiss-row" style="--i: 1"><span class="kiss-letter">I</span><span class="kiss-word">It</span></div>
        <div class="kiss-row" style="--i: 2"><span class="kiss-letter">S</span><span class="kiss-word">Short and</span></div>
        <div class="kiss-row" style="--i: 3"><span class="kiss-letter">S</span><span class="kiss-word">Simple</span></div>
      </div>
    </div>

    <div class="kiss-made-by" v-click="2" aria-hidden="true">
      <svg class="kiss-arrow" viewBox="0 0 90 60" fill="none" aria-hidden="true">
        <line x1="88" y1="58" x2="8" y2="6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        <polyline points="26,6 8,6 13,24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span class="kiss-note-text">This was made by an LLM</span>
    </div>
  </div>
</template>

<style scoped>
.kiss-transition {
  position: relative;
  display: grid;
  place-items: center;
}

.kiss-original,
.kiss-show {
  grid-area: 1 / 1;
}

.kiss-original {
  transition: opacity 0.45s ease;
}

.kiss-inline {
  font-weight: 700;
}

.kiss-src-letter {
  display: inline-block;
  line-height: 1;
  transition: opacity 0.12s ease;
}

.kiss-active .kiss-src-letter {
  opacity: 0;
}

.kiss-show {
  display: flex;
  justify-content: center;
  align-items: center;
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
}

.kiss-show.is-active {
  visibility: visible;
  opacity: 1;
}

.kiss-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.06em;
  font-size: 4.5rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1;
}

.kiss-row {
  display: grid;
  align-items: center;
}

.kiss-row > span {
  grid-area: 1 / 1;
  justify-self: start;
  width: max-content;
  white-space: nowrap;
  line-height: 1;
}

.kiss-word {
  opacity: 0;
}

.kiss-show.is-expanded .kiss-letter {
  animation: kiss-letter-out 0.45s ease forwards;
  animation-delay: calc(0.18s + var(--i) * 0.16s);
}

.kiss-show.is-expanded .kiss-word {
  animation: kiss-word-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
  animation-delay: calc(0.26s + var(--i) * 0.16s);
}

.kiss-made-by {
  position: absolute;
  right: 0;
  bottom: -2.2rem;
  display: flex;
  align-items: flex-end;
  gap: 0.3rem;
  color: #dc2626;
  font-size: 0.8rem;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(0.25rem);
  transition: opacity 0.35s ease, transform 0.35s ease;
  pointer-events: none;
}

.kiss-arrow {
  width: 6.5rem;
  height: 4.5rem;
  flex-shrink: 0;
  overflow: visible;
}

.kiss-note-text {
  position: relative;
  top: 0.3rem;
  line-height: 1;
}

.kiss-made-by.slidev-vclick-current,
.kiss-made-by.slidev-vclick-prior {
  opacity: 1;
  transform: translateY(0);
}

@keyframes kiss-letter-out {
  to {
    opacity: 0;
    transform: scale(0.65);
    filter: blur(4px);
  }
}

@keyframes kiss-word-in {
  from {
    opacity: 0;
    transform: translateX(-1.5rem);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
