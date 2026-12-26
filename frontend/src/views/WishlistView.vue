<template>
  <div class="max-w-[1280px] mx-auto px-6 pb-16 pt-6 max-sm:px-2 max-sm:pb-20 max-sm:pt-3">

    <!-- Notification Toast -->
    <div v-if="toastMessage" class="flex items-center gap-3 px-4 py-3 mb-6 bg-[var(--success-bg)] border border-[var(--success)]/30 text-[var(--success)] rounded-[var(--radius-md)]">
      <CheckCircle2 :size="18" />
      <span class="text-[0.88rem] font-medium">{{ toastMessage }}</span>
      <button @click="toastMessage = ''" class="ml-auto bg-transparent border-none text-inherit cursor-pointer p-1"><X :size="15" /></button>
    </div>

    <!-- Main Content Section -->
    <main>
      <!-- Classic Header -->
      <div class="mb-8 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-[var(--border-color)] pb-5 max-sm:mb-6 max-sm:pb-4">
        <div>
          <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)] block mb-1">Personal Shelf</span>
          <h1 class="font-serif-classic text-[1.9rem] max-sm:text-[1.5rem] font-bold text-[var(--text-primary)] tracking-tight mb-1">{{ localeStore.t('myCollection') }}</h1>
          <p class="text-[0.9rem] text-[var(--text-secondary)]">
            <template v-if="booksStore.loading">{{ localeStore.t('loadingCollection') }}</template>
            <template v-else>{{ localeStore.t('youHaveSaved') }} {{ wishlistBooks.length }} {{ wishlistBooks.length === 1 ? localeStore.t('bookSingular') : localeStore.t('booksPlural') }}</template>
          </p>
        </div>
        
        <button @click="clearAllWishlist" :disabled="booksStore.loading || wishlistBooks.length === 0" class="classic-btn-secondary inline-flex items-center gap-2 px-3.5 py-2 text-[0.83rem] hover:!text-[var(--danger)] hover:!border-[var(--danger)]/40 hover:!bg-[var(--danger-bg)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer">
          <Trash2 :size="14" /> 
          <span>{{ localeStore.t('clearCollection') }}</span>
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="booksStore.loading" class="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6 max-sm:grid-cols-2 max-sm:gap-4 xl:grid-cols-5">
        <BookSkeleton v-for="n in 10" :key="n" />
      </div>

      <!-- Empty State -->
      <div v-else-if="wishlistBooks.length === 0" class="max-w-[500px] mx-auto my-16 p-10 text-center">
        <Bookmark :size="40" stroke-width="1.5" class="text-[var(--text-muted)] opacity-50 mx-auto mb-4" />
        <h2 class="font-serif-classic text-[1.25rem] font-bold text-[var(--text-primary)] mb-2">{{ localeStore.t('emptyCollection') }}</h2>
        <p class="text-[0.9rem] text-[var(--text-secondary)] leading-relaxed mb-6">
          {{ localeStore.t('emptyCollectionSub') }}
        </p>
        <router-link to="/catalog" class="classic-btn-primary inline-flex items-center gap-2 px-5 py-2 text-[0.88rem] no-underline">
          <BookOpen :size="15" /> {{ localeStore.t('browseCatalog') }}
        </router-link>
      </div>

      <!-- Wishlist Books Grid (Using standard BookCard component) -->
      <div v-else class="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6 max-sm:grid-cols-2 max-sm:gap-4 xl:grid-cols-5">
        <BookCard 
          v-for="book in wishlistBooks" 
          :key="book.id" 
          :book="book" 
          @read="openReaderModal" 
          @borrow="openBorrowModal"
        />
      </div>
    </main>

    <!-- Reader Modal -->
    <ReaderModal 
      :is-open="isReaderOpen" 
      :book="selectedBook" 
      @close="isReaderOpen = false"
      @borrow="openBorrowFromReader"
    />

    <!-- Borrow Modal -->
    <BorrowModal 
      :is-open="isBorrowOpen" 
      :book="selectedBook" 
      @close="isBorrowOpen = false"
      @success="handleBorrowSuccess"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useBooksStore } from '../stores/books';
import { useAuthStore } from '../stores/auth';
import { useWishlistStore } from '../stores/wishlist';
import { useLocaleStore } from '../stores/locale';
import { useRouter } from 'vue-router';
import BookCard from '../components/BookCard.vue';
import BookSkeleton from '../components/BookSkeleton.vue';
import ReaderModal from '../components/ReaderModal.vue';
import BorrowModal from '../components/BorrowModal.vue';
import { 
  Heart, Bookmark, BookOpen, BookOpenCheck, BookmarkPlus, 
  Trash2, Loader2, CheckCircle2, X 
} from 'lucide-vue-next';

import { useToastStore } from '../stores/toast';
import { useConfirmStore } from '../stores/confirm';

const booksStore = useBooksStore();
const authStore = useAuthStore();
const wishlistStore = useWishlistStore();
const localeStore = useLocaleStore();
const toastStore = useToastStore();
const router = useRouter();

const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const selectedBook = ref(null);
const isReaderOpen = ref(false);
const isBorrowOpen = ref(false);
const toastMessage = ref('');

const wishlistBooks = computed(() => {
  return (booksStore.books || []).filter(b => wishlistStore.isInWishlist(b.id));
});

onMounted(() => {
  booksStore.fetchBooks();
});

function removeFromWishlist(book) {
  wishlistStore.toggleWishlist(book.id);
  toastStore.showWishlist(book.title, false);
}

async function clearAllWishlist() {
  const confirmStore = useConfirmStore();
  const confirmed = await confirmStore.showConfirm({
    title: 'Clear Collection',
    message: 'Are you sure you want to remove all books from your collection? This action cannot be undone.',
    confirmText: 'Clear All',
    type: 'danger'
  });

  if (confirmed) {
    await wishlistStore.clearWishlist();
    toastStore.showSuccess('Your collection has been cleared.', 'Collection Cleared');
  }
}

function openReaderModal(book) {
  router.push(`/read/${book.id}`);
}

function openBorrowModal(book) {
  if (!authStore.isAuthenticated) {
    router.push({ name: 'login', query: { redirect: '/wishlist' } });
    return;
  }
  selectedBook.value = book;
  isBorrowOpen.value = true;
}

function openBorrowFromReader(book) {
  isReaderOpen.value = false;
  openBorrowModal(book);
}

function handleBorrowSuccess(msg) {
  toastMessage.value = msg || 'Borrowing request submitted successfully!';
  booksStore.fetchBooks();
}
</script>


