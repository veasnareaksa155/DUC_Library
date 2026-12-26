<template>
  <!-- Floating Check-In Button (Global for Mobile & Desktop) -->
  <div v-if="authStore.isAuthenticated && authStore.user?.role !== 'admin' && !hideOnReadPage" class="fixed right-4 md:right-7 bottom-[82px] md:bottom-7 z-[9998]">
    <button 
      @click="openCheckinModal"
      class="flex w-12 h-12 rounded-full items-center justify-center z-[9999] transition-colors outline-none cursor-pointer border shadow-[var(--shadow-panel)]"
      :class="checkinStore.hasCheckedInToday ? 'bg-[var(--success)] border-[var(--success)] text-white' : 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white dark:text-[#12151A] hover:bg-[var(--accent-primary-hover)]'"
      :title="checkinStore.hasCheckedInToday ? localeStore.t('checkedIn') : localeStore.t('checkInToLibrary')"
    >
      <MapPin :size="20" :stroke-width="2" />
    </button>
  </div>

  <nav v-if="!hideOnReadPage" class="hidden md:hidden max-md:flex items-center justify-around fixed bottom-0 left-0 right-0 h-[62px] bg-[var(--bg-card)]/95 backdrop-blur-sm border-t border-[var(--border-color)] z-[9999] pb-[env(safe-area-inset-bottom)]">
    
    <button @click="goToHome" class="relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors cursor-pointer border-none bg-transparent" :class="isHomeActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'">
      <span v-if="isHomeActive" class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[var(--accent-primary)]"></span>
      <Home :size="19" :stroke-width="isHomeActive ? 2.2 : 1.7" />
      <span class="text-[0.62rem] font-medium tracking-tight">{{ localeStore.t('home') || 'Home' }}</span>
    </button>

    <button @click="goToCatalog" class="relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors cursor-pointer border-none bg-transparent" :class="isCatalogActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'">
      <span v-if="isCatalogActive" class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[var(--accent-primary)]"></span>
      <Tags :size="19" :stroke-width="isCatalogActive ? 2.2 : 1.7" />
      <span class="text-[0.62rem] font-medium tracking-tight">{{ localeStore.t('catalog') || 'Catalog' }}</span>
    </button>

    <router-link v-if="authStore.isAuthenticated" to="/my-borrowings" class="relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors no-underline" :class="route.path === '/my-borrowings' ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'">
      <span v-if="route.path === '/my-borrowings'" class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[var(--accent-primary)]"></span>
      <Bookmark :size="19" :stroke-width="route.path === '/my-borrowings' ? 2.2 : 1.7" />
      <span class="text-[0.62rem] font-medium tracking-tight">{{ localeStore.t('myBooks') }}</span>
    </router-link>

    <button v-if="authStore.isAuthenticated && authStore.user?.role !== 'admin'" @click="goToWishlist" class="relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors cursor-pointer border-none bg-transparent" :class="isWishlistActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'">
      <span v-if="isWishlistActive" class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[var(--accent-primary)]"></span>
      <Library :size="19" :stroke-width="isWishlistActive ? 2.2 : 1.7" />
      <span class="text-[0.62rem] font-medium tracking-tight">{{ localeStore.t('wishlist') || 'Collection' }}</span>
    </button>

    <button @click="handleProfileClick" class="relative flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors cursor-pointer border-none bg-transparent" :class="isProfileActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'">
      <span v-if="isProfileActive" class="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[var(--accent-primary)]"></span>
      <User :size="19" :stroke-width="isProfileActive ? 2.2 : 1.7" />
      <span class="text-[0.62rem] font-medium tracking-tight">{{ authStore.isAuthenticated ? localeStore.t('profile') : localeStore.t('login') }}</span>
    </button>

  </nav>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Home, BookOpen, Bookmark, Heart, User, MapPin, Library, Tags } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useLocaleStore } from '../stores/locale';
import { useBooksStore } from '../stores/books';
import { useCheckinStore } from '../stores/checkin';

const authStore = useAuthStore();
const localeStore = useLocaleStore();
const booksStore = useBooksStore();
const checkinStore = useCheckinStore();
const route = useRoute();
const router = useRouter();

function openCheckinModal() {
  checkinStore.openModal();
}

const hideOnReadPage = computed(() => route.path.startsWith('/read'));
const isHomeActive = computed(() => route.path === '/');
const isCatalogActive = computed(() => route.path === '/catalog');
const isWishlistActive = computed(() => route.path === '/wishlist');
const isProfileActive = computed(() => route.path === '/profile');

function goToHome() {
  booksStore.selectedCategory = 'all';
  router.push('/');
}

function goToCatalog() {
  booksStore.selectedCategory = 'all';
  router.push('/catalog');
}

function goToWishlist() {
  router.push('/wishlist');
}

function handleProfileClick() {
  if (!authStore.isAuthenticated) {
    router.push('/login');
  } else {
    router.push('/profile');
  }
}
</script>


