<template>
  <div class="max-w-[1280px] mx-auto px-6 pb-16 pt-8 max-sm:px-4 max-sm:pt-5">
    <header class="mb-7 pb-5 border-b border-[var(--border-color)]">
      <div>
        <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)] block mb-1">Member Record</span>
        <h1 class="font-serif-classic text-[1.95rem] font-bold text-[var(--text-primary)] mb-1 tracking-tight">{{ localeStore.t('myBorrowingsTitle') }}</h1>
        <p class="text-[0.92rem] text-[var(--text-secondary)]">{{ localeStore.t('myBorrowingsSubtitle') }}</p>
      </div>
    </header>

    <!-- Tab Filters -->
    <div v-if="borrowingsStore.myBorrowings.length > 0 && !borrowingsStore.loading" class="flex items-center gap-1.5 mb-7 overflow-x-auto scrollbar-none w-full pb-1">
      <button @click="setTab('all')" class="px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium transition-colors whitespace-nowrap cursor-pointer shrink-0" :class="activeTab === 'all' ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'">{{ localeStore.t('allBorrowings') }}</button>
      <button @click="setTab('active')" class="px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium transition-colors whitespace-nowrap cursor-pointer shrink-0" :class="activeTab === 'active' ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'">{{ localeStore.t('active') }}</button>
      <button @click="setTab('returned')" class="px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium transition-colors whitespace-nowrap cursor-pointer shrink-0" :class="activeTab === 'returned' ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'">{{ localeStore.t('returned') }}</button>
      <button @click="setTab('rejected')" class="px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium transition-colors whitespace-nowrap cursor-pointer shrink-0" :class="activeTab === 'rejected' ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'">{{ localeStore.t('rejected') }}</button>
    </div>

    <!-- Skeleton Loading State -->
    <div v-if="borrowingsStore.loading" class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div v-for="n in 4" :key="n" class="flex gap-5 p-5 bg-[var(--bg-card)] rounded-[var(--radius-lg)] border border-[var(--border-color)] max-sm:p-4 max-sm:gap-4 animate-pulse">
        <div class="w-[86px] h-[122px] bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] shrink-0"></div>
        <div class="flex-1 flex flex-col min-w-0">
          <div class="flex justify-between items-start mb-3">
            <div class="w-16 h-4 bg-[var(--bg-secondary)] rounded"></div>
            <div class="w-24 h-3 bg-[var(--bg-secondary)] rounded mt-1"></div>
          </div>
          <div class="w-3/4 h-5 bg-[var(--bg-secondary)] rounded mb-2"></div>
          <div class="w-1/2 h-4 bg-[var(--bg-secondary)] rounded mb-5"></div>
          <div class="w-28 h-3 bg-[var(--bg-secondary)] rounded mb-4"></div>
          <div class="flex gap-3 mt-auto pt-2">
            <div class="flex-1 h-9 bg-[var(--bg-secondary)] rounded-[var(--radius-md)]"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="filteredBorrowings.length === 0" class="text-center py-20 text-[var(--text-muted)]">
      <BookmarkX :size="48" stroke-width="1.5" class="text-[var(--text-muted)] opacity-50 mx-auto mb-4" />
      <h3 class="font-serif-classic text-[1.2rem] font-bold mb-1.5 text-[var(--text-primary)]">{{ borrowingsStore.myBorrowings.length === 0 ? localeStore.t('noActiveBorrowings') : localeStore.t('noBooksFound') }}</h3>
      <p class="text-[0.9rem] text-[var(--text-secondary)]">{{ borrowingsStore.myBorrowings.length === 0 ? localeStore.t('noActiveBorrowingsSub') : localeStore.t('noBooksMatch') }}</p>
      
      <button v-if="activeTab !== 'all' && borrowingsStore.myBorrowings.length > 0" @click="setTab('all')" class="classic-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2 text-[0.86rem] mt-5 cursor-pointer">
        {{ localeStore.t('viewAllBorrowings') }}
      </button>
      <router-link v-else to="/" class="classic-btn-primary inline-flex items-center justify-center gap-2 px-5 py-2 text-[0.86rem] mt-5 no-underline">
        <Library :size="15" /> {{ localeStore.t('browseCatalog') }}
      </router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div v-for="item in paginatedBorrowings" :key="item.id" class="flex gap-5 p-5 bg-[var(--bg-card)] rounded-[var(--radius-lg)] border border-[var(--border-color)] hover:border-[var(--border-strong)] transition-colors max-sm:p-4 max-sm:gap-4 relative">
        
        <!-- Book Cover -->
        <div class="relative shrink-0 self-start">
          <img :src="item.book_cover || fallbackCover" :alt="item.book_title" class="w-[86px] h-[122px] max-sm:w-[72px] max-sm:h-[104px] object-contain rounded-[var(--radius-sm)] border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1" />
        </div>
        
        <div class="flex-1 flex flex-col relative z-10 min-w-0">
          <div class="flex justify-between items-center mb-2 flex-wrap gap-2">
            <!-- Status Badge -->
            <span class="inline-flex items-center gap-1.5 px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.06em] rounded-[var(--radius-sm)] border" :class="[
              item.status === 'returned' ? 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/25' : 
              item.status === 'approved' ? 'bg-[var(--info-bg)] text-[var(--info)] border-[var(--info)]/25' : 
              item.status === 'rejected' ? 'bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger)]/25' :
              'bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning)]/25'
            ]">
              <span class="w-1.5 h-1.5 rounded-full" :class="[
                item.status === 'returned' ? 'bg-[var(--success)]' : 
                item.status === 'approved' ? 'bg-[var(--info)]' : 
                item.status === 'rejected' ? 'bg-[var(--danger)]' :
                'bg-[var(--warning)]'
              ]"></span>
              {{ localeStore.t(item.status) || item.status }}
            </span>
            <span class="text-[0.7rem] font-medium text-[var(--text-muted)] tabular-nums">REQ: {{ formatDate(item.borrow_date) }}</span>
          </div>

          <h3 class="font-serif-classic text-[1.05rem] font-bold text-[var(--text-primary)] leading-snug mb-1 truncate">{{ item.book_title }}</h3>
          <p class="text-[0.84rem] text-[var(--text-secondary)] mb-3 truncate">{{ localeStore.t('by') }} {{ item.book_author }}</p>

          <!-- Due Date -->
          <div class="flex items-center gap-2 mb-3 text-[0.82rem]">
            <Calendar :size="14" class="text-[var(--text-muted)] shrink-0" />
            <span class="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">{{ localeStore.t('dueDate') || 'Due:' }}</span>
            <span class="font-medium text-[var(--text-primary)] tabular-nums">{{ formatDate(item.due_date) }}</span>
          </div>

          <div v-if="item.admin_notes" class="flex items-start gap-2 text-[0.79rem] text-[var(--warning)] bg-[var(--warning-bg)] px-3 py-2 rounded-[var(--radius-sm)] mb-3 border border-[var(--warning)]/25">
            <Info :size="14" class="shrink-0 mt-0.5" /> <span><strong class="font-semibold">{{ localeStore.t('note') }}</strong> {{ item.admin_notes }}</span>
          </div>

          <!-- Actions -->
          <div class="flex gap-2.5 mt-auto pt-3 border-t border-[var(--border-color)]">
            <button 
              @click="router.push(`/read/${item.book_id}`)" 
              class="classic-btn-secondary flex-1 flex items-center justify-center gap-1.5 h-8 text-[0.8rem] cursor-pointer">
              <BookOpen :size="14" /> {{ localeStore.t('read') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Pagination -->
    <div v-if="totalPages > 1 && !borrowingsStore.loading" class="flex justify-center items-center gap-2 mt-10 mb-4">
      <button @click="prevPage" :disabled="currentPage === 1" class="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors">
        <ChevronLeft :size="16" />
      </button>

      <div class="flex items-center gap-1">
        <button v-for="page in totalPages" :key="page" @click="setPage(page)" class="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center text-[0.82rem] font-semibold transition-colors cursor-pointer" :class="currentPage === page ? 'classic-btn-primary' : 'bg-transparent border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]'">
          {{ page }}
        </button>
      </div>

      <button @click="nextPage" :disabled="currentPage === totalPages" class="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors">
        <ChevronRight :size="16" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useBorrowingsStore } from '../stores/borrowings';
import { useLocaleStore } from '../stores/locale';
import { Loader2, BookmarkX, Library, Calendar, Info, BookOpen, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const router = useRouter();
const borrowingsStore = useBorrowingsStore();
const localeStore = useLocaleStore();
const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const actionLoading = ref(null);

// Pagination & Filtering state
const activeTab = ref('all');
const currentPage = ref(1);
const itemsPerPage = 6;

const filteredBorrowings = computed(() => {
  let list = borrowingsStore.myBorrowings;
  if (activeTab.value === 'active') {
    return list.filter(b => b.status === 'pending' || b.status === 'approved');
  }
  if (activeTab.value === 'returned') {
    return list.filter(b => b.status === 'returned');
  }
  if (activeTab.value === 'rejected') {
    return list.filter(b => b.status === 'rejected');
  }
  return list;
});

const totalPages = computed(() => Math.ceil(filteredBorrowings.value.length / itemsPerPage) || 1);

const paginatedBorrowings = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredBorrowings.value.slice(start, start + itemsPerPage);
});

function setTab(tab) {
  activeTab.value = tab;
  currentPage.value = 1;
}

function prevPage() {
  if (currentPage.value > 1) currentPage.value--;
}

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++;
}

function setPage(page) {
  currentPage.value = page;
}

onMounted(() => {
  borrowingsStore.fetchMyBorrowings();
});

function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

async function handleReturn(borrowingId) {
  actionLoading.value = borrowingId;
  try {
    await borrowingsStore.returnBook(borrowingId);
  } catch (err) {
    alert(err.message || 'Failed to return book');
  } finally {
    actionLoading.value = null;
  }
}
</script>

