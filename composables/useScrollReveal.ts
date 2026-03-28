import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export function useScrollReveal(threshold = 0.1) {
  const target = ref<HTMLElement>()
  const isVisible = ref(false)

  useIntersectionObserver(
    target,
    ([{ isIntersecting }]) => {
      if (isIntersecting) {
        isVisible.value = true
      }
    },
    { threshold }
  )

  return { target, isVisible }
}
