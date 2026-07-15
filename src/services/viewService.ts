import { ref, onMounted, onUnmounted } from 'vue'

const MOBILE_BREAKPOINT = '(max-width: 768px)'

export function useDevice() {
  // Declare isMobile and isDesktop variables (Cannot be changed)
  const isMobile = ref(false)
  const isDesktop = ref(true)
  
  // Declare mediaQueryList variable (Can be changed)
  let mediaQueryList: MediaQueryList | null = null
  
  // Declare updateDevice function (Cannot be changed)
  const updateDevice = (event: MediaQueryListEvent | MediaQueryList) => {
    isMobile.value = event.matches
    isDesktop.value = !event.matches
  }
  
  // Declare onMounted function
  onMounted(() => {
    mediaQueryList = window.matchMedia(MOBILE_BREAKPOINT)
    // Declare initial check
    updateDevice(mediaQueryList)
    // Declare change listener
    mediaQueryList.addEventListener('change', updateDevice)
  })
  
  // Declare onUnmounted function
  onUnmounted(() => {
    mediaQueryList?.removeEventListener('change', updateDevice)
  })
  
  return { isMobile, isDesktop }
}