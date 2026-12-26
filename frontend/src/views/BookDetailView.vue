<template>
  <div class="max-w-[1280px] mx-auto px-4 lg:px-6 pt-6 pb-16">
    <!-- Top Bar -->
    <div class="flex items-center justify-between gap-4 mb-5">
      <button @click="router.back()" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] text-[0.84rem] font-semibold transition-colors cursor-pointer">
        <ArrowLeft :size="15" />
        <span>{{ localeStore.t('backToCatalog') }}</span>
      </button>
    </div>

    <!-- Skeleton Loading State -->
    <div v-if="loading" class="p-6 sm:p-8 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl animate-pulse">
      <div class="grid grid-cols-[260px_1fr] gap-8 max-md:grid-cols-1 max-sm:gap-6">
        <div class="w-full aspect-[3/4] bg-[var(--bg-secondary)] rounded-xl"></div>
        <div class="flex flex-col">
          <div class="h-5 w-32 bg-[var(--bg-secondary)] rounded-full mb-4"></div>
          <div class="h-8 w-full max-w-lg bg-[var(--bg-secondary)] rounded mb-3"></div>
          <div class="h-4 w-44 bg-[var(--bg-secondary)] rounded mb-6"></div>
          <div class="h-16 w-full bg-[var(--bg-secondary)] rounded-xl mb-6"></div>
          <div class="space-y-2.5 mb-8">
            <div class="h-3.5 w-full bg-[var(--bg-secondary)] rounded"></div>
            <div class="h-3.5 w-5/6 bg-[var(--bg-secondary)] rounded"></div>
            <div class="h-3.5 w-4/6 bg-[var(--bg-secondary)] rounded"></div>
          </div>
          <div class="flex gap-3 mt-auto">
            <div class="h-10 w-44 bg-[var(--bg-secondary)] rounded-lg"></div>
            <div class="h-10 w-36 bg-[var(--bg-secondary)] rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Book Detail Card -->
    <div v-else-if="book" class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-[var(--shadow-panel)] overflow-hidden">
      <div class="h-1 bg-gradient-to-r from-[var(--accent-primary)] via-[var(--accent-primary)]/50 to-transparent"></div>
      
      <div class="p-6 sm:p-8 lg:p-9 grid grid-cols-[250px_1fr] lg:grid-cols-[270px_1fr] gap-8 lg:gap-10 max-md:grid-cols-1 max-sm:gap-6">
        <!-- Left: Cover Art -->
        <div class="max-md:max-w-[220px] max-md:mx-auto w-full">
          <div class="relative p-2.5 bg-[var(--bg-secondary)]/70 border border-[var(--border-color)] rounded-xl shadow-sm group">
            <img :src="book.cover_url || fallbackCover" :alt="book.title" class="w-full aspect-[3/4] object-cover rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.22)] transition-transform duration-300 group-hover:scale-[1.01]" />
            
            <!-- Quick Wishlist Heart on Cover -->
            <button
              @click="handleWishlistToggle"
              class="absolute top-4 right-4 h-8 px-2.5 rounded-lg bg-[var(--bg-card)]/90 backdrop-blur-sm border border-[var(--border-color)] text-[var(--text-secondary)] flex items-center gap-1.5 cursor-pointer transition-all hover:text-[var(--danger)] hover:border-[var(--danger)]/40 shadow-sm"
              :class="{ '!text-[var(--danger)] !border-[var(--danger)]/40': isSaved }"
              :title="localeStore.t('wishlist')"
            >
              <Heart :size="14" :fill="isSaved ? 'currentColor' : 'none'" />
              <span class="text-[0.75rem] font-bold tabular-nums">{{ book.wishlist_count || 0 }}</span>
            </button>
          </div>
        </div>

        <!-- Right: Book Info & Actions -->
        <div class="flex flex-col min-w-0">
          <!-- Category & Stock Badges -->
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.72rem] font-semibold bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20" :style="(localeStore.currentLang === 'km' && book.category_name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''">
              {{ (localeStore.currentLang === 'km' && book.category_name_km) ? book.category_name_km : (book.category_name || 'General') }}
            </span>

            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[0.72rem] font-semibold border" :class="book.copies_available <= 0 ? 'bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger)]/25' : 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/25'">
              <span class="w-1.5 h-1.5 rounded-full" :class="book.copies_available <= 0 ? 'bg-[var(--danger)]' : 'bg-[var(--success)]'"></span>
              {{ book.copies_available > 0 ? `${book.copies_available} ${localeStore.t('of')} ${book.copies_total} ${localeStore.t('physicalCopiesAvailable')}` : localeStore.t('outOfStock') }}
            </span>
          </div>

          <!-- Title & Author -->
          <h1 class="font-serif-classic text-[1.75rem] sm:text-[2.1rem] font-bold leading-[1.25] mb-1.5 text-[var(--text-primary)]">{{ book.title }}</h1>
          <p class="text-[0.95rem] text-[var(--text-secondary)] mb-5">
            {{ localeStore.t('by') }} <span class="font-semibold text-[var(--text-primary)]">{{ book.author || 'Unknown' }}</span>
          </p>

          <!-- Metadata Grid -->
          <div class="grid grid-cols-3 max-sm:grid-cols-1 gap-3 p-3.5 rounded-xl bg-[var(--bg-secondary)]/50 border border-[var(--border-color)] mb-6">
            <div class="flex flex-col gap-0.5 sm:px-2">
              <span class="text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)] font-semibold">{{ localeStore.t('publisher') }}</span>
              <span class="text-[0.86rem] font-semibold text-[var(--text-primary)] truncate">{{ book.publisher || 'N/A' }}</span>
            </div>
            <div class="flex flex-col gap-0.5 sm:px-2 sm:border-l sm:border-[var(--border-color)]">
              <span class="text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)] font-semibold">{{ localeStore.t('year') }}</span>
              <span class="text-[0.86rem] font-semibold text-[var(--text-primary)] tabular-nums">{{ book.publish_year || 'N/A' }}</span>
            </div>
            <div class="flex flex-col gap-0.5 sm:px-2 sm:border-l sm:border-[var(--border-color)]">
              <span class="text-[0.68rem] uppercase tracking-wider text-[var(--text-muted)] font-semibold">{{ localeStore.t('isbn') }}</span>
              <span class="text-[0.84rem] font-semibold text-[var(--text-primary)] font-mono truncate">{{ book.isbn || 'N/A' }}</span>
            </div>
          </div>

          <!-- Synopsis -->
          <div class="mb-7">
            <h3 class="text-[0.74rem] font-bold uppercase tracking-wider mb-2 text-[var(--text-muted)]">{{ localeStore.t('synopsisDescription') }}</h3>
            <p class="text-[0.9rem] text-[var(--text-secondary)] leading-[1.75]">{{ book.description || localeStore.t('noDescription') }}</p>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-3 max-sm:grid max-sm:grid-cols-2 mt-auto pt-4 border-t border-[var(--border-color)]">
            <button @click="handleRead" class="classic-btn-primary max-sm:col-span-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-[0.88rem] font-semibold cursor-pointer active:scale-[0.98] transition-all">
              <BookOpen :size="16" /> {{ localeStore.t('readDigitalBook') }}
            </button>
            <button 
              @click="openBorrow" 
              class="classic-btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[0.88rem] font-semibold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed active:scale-[0.98] transition-all"
              :disabled="book.copies_available <= 0"
            >
              <BookmarkPlus :size="16" />
              <span class="max-sm:hidden">{{ localeStore.t('borrowPhysicalCopy') }}</span>
              <span class="hidden max-sm:inline">{{ localeStore.t('borrow') }}</span>
            </button>
            <button 
              @click="handleWishlistToggle" 
              class="classic-btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[0.88rem] font-semibold cursor-pointer active:scale-[0.98] transition-all"
              :class="{ '!text-[var(--danger)] !border-[var(--danger)]/40 !bg-[var(--danger-bg)]': isSaved }"
            >
              <Heart :size="15" :fill="isSaved ? 'currentColor' : 'none'" /> 
              <span>{{ localeStore.t('wishlist') }} <span class="tabular-nums">({{ book.wishlist_count || 0 }})</span></span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Reader Modal -->
    <ReaderModal 
      :is-open="isReaderOpen" 
      :book="book" 
      @close="isReaderOpen = false"
      @borrow="openBorrowFromReader"
    />

    <!-- Borrow Modal -->
    <BorrowModal 
      :is-open="isBorrowOpen" 
      :book="book" 
      @close="isBorrowOpen = false"
      @success="handleBorrowSuccess"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useBooksStore } from '../stores/books';
import { useAuthStore } from '../stores/auth';
import { useToastStore } from '../stores/toast';
import { useWishlistStore } from '../stores/wishlist';
import { useLocaleStore } from '../stores/locale';
import ReaderModal from '../components/ReaderModal.vue';
import BorrowModal from '../components/BorrowModal.vue';
import { ArrowLeft, Loader2, PackageCheck, BookOpen, BookmarkPlus, Heart } from 'lucide-vue-next';

const route = useRoute();
const router = useRouter();
const booksStore = useBooksStore();
const authStore = useAuthStore();
const toastStore = useToastStore();
const wishlistStore = useWishlistStore();
const localeStore = useLocaleStore();

const book = computed(() => booksStore.currentBook);
const isSaved = computed(() => book.value ? wishlistStore.isInWishlist(book.value.id) : false);

async function handleWishlistToggle() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to add to wishlist!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  const added = await wishlistStore.toggleWishlist(book.value.id);
  toastStore.showWishlist(book.value.title, added);
}
const loading = ref(true);
const isReaderOpen = ref(false);
const isBorrowOpen = ref(false);
const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const fetchBook = async () => {
  try {
    await booksStore.fetchBookById(route.params.id);
  } catch (err) {
    console.error('Failed to load book:', err);
    toastStore.show('This book is no longer available in the catalog.', { type: 'error', title: 'Book Removed' });
    router.replace('/');
  }
};

onMounted(async () => {
  await fetchBook();
  loading.value = false;
  window.addEventListener('catalog_updated', fetchBook);
});

onUnmounted(() => {
  window.removeEventListener('catalog_updated', fetchBook);
});

function handleRead() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to read books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  router.push(`/read/${book.value.id}`);
}

function openBorrow() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to borrow books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  isBorrowOpen.value = true;
}

function openBorrowFromReader() {
  isReaderOpen.value = false;
  openBorrow();
}

function handleBorrowSuccess(msg) {
  fetchBook();
}
</script>

