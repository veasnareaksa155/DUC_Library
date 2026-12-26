<template>
  <Transition name="fab-bounce">
    <button 
      v-if="isVisible" 
      @click="scrollToTop" 
      :class="[
        'fixed w-12 h-12 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-secondary)] flex items-center justify-center cursor-pointer z-[999] shadow-[var(--shadow-subtle)] transition-colors hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] print:hidden',
        hasCheckinBtn 
          ? 'bottom-[142px] right-4 md:bottom-[88px] md:right-7' 
          : 'bottom-[82px] right-4 md:bottom-7 md:right-7'
      ]"
      title="Back to Top"
      aria-label="Back to Top"
    >
      <ChevronUp :size="20" :stroke-width="2" />
    </button>
  </Transition>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { ChevronUp } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useRoute } from 'vue-router';

const authStore = useAuthStore();
const route = useRoute();

const hasCheckinBtn = computed(() => {
  return authStore.isAuthenticated && authStore.user?.role !== 'admin' && !route.path.startsWith('/read');
});

const isVisible = ref(false);

function handleScroll() {
  isVisible.value = window.scrollY > 280;
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.fab-bounce-enter-active,
.fab-bounce-leave-active {
  transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fab-bounce-enter-from,
.fab-bounce-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.6);
}
</style>
