<template>
  <main class="flex-1 min-w-0 py-7 px-8 pb-16 max-[900px]:px-4 max-w-none print:w-full print:p-0 print:m-0 print:block overflow-x-hidden">
    <!-- Clean Classic Header -->
    <header class="mb-7 pb-5 border-b border-[var(--border-color)] flex items-end justify-between gap-4 flex-wrap">
      <div>
        <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)] block mb-1">Reader Insights</span>
        <h1 class="font-serif-classic text-[1.9rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">Wishlist Trends</h1>
        <p class="text-[0.9rem] text-[var(--text-secondary)] mt-1">Discover which titles are most saved by students in real time.</p>
      </div>
      <div v-if="wishlistStore.popularBooks.length > 0" class="text-[0.8rem] text-[var(--text-muted)] tabular-nums">
        <span class="font-semibold text-[var(--text-primary)]">{{ wishlistStore.popularBooks.length }}</span> titles tracked
      </div>
    </header>

    <!-- Clean Skeleton State -->
    <div v-if="loading && wishlistStore.popularBooks.length === 0" class="flex flex-col gap-6 animate-pulse">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="i in 3" :key="'sk-top-'+i" class="h-44 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)]"></div>
      </div>
      <div class="h-64 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)]"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="wishlistStore.popularBooks.length === 0" class="w-full py-20 flex flex-col items-center justify-center text-center bg-[var(--bg-card)] rounded-[var(--radius-lg)] border border-[var(--border-color)]">
      <HeartOff :size="36" stroke-width="1.5" class="text-[var(--text-muted)] opacity-50 mb-3" />
      <h3 class="font-serif-classic text-[1.2rem] font-bold text-[var(--text-primary)] mb-1">No Wishlist Data Yet</h3>
      <p class="text-[0.88rem] text-[var(--text-secondary)] max-w-md">Students haven't saved any books yet. Popular titles will appear here automatically.</p>
    </div>

    <!-- Data Loaded State -->
    <div v-else class="flex flex-col gap-7">
      
      <!-- Top 3 Most Saved Titles (Clean Classic Editorial Cards) -->
      <section v-if="top3.length > 0">
        <div class="flex items-center gap-3 mb-4">
          <h2 class="text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">Top Saved Titles</h2>
          <div class="h-px bg-[var(--border-color)] flex-1"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div 
            v-for="(book, idx) in top3" 
            :key="book.id"
            class="relative bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)] overflow-hidden flex gap-4 p-4 hover:border-[var(--border-strong)] transition-colors"
          >
            <!-- Subtle top rank accent rule -->
            <div 
              class="absolute top-0 left-0 right-0 h-[3px]"
              :class="idx === 0 ? 'bg-[var(--accent-gold)]' : (idx === 1 ? 'bg-[var(--text-muted)]' : 'bg-[#8C6239]')"
            ></div>

            <!-- Book Cover (unobstructed!) -->
            <div class="w-[74px] h-[104px] rounded-[var(--radius-sm)] overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-color)] shrink-0">
              <img v-if="book.cover_url" :src="book.cover_url" :alt="book.title" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center text-[var(--text-muted)]">
                <BookOpen :size="20" />
              </div>
            </div>

            <!-- Metadata -->
            <div class="flex flex-col flex-1 min-w-0 pt-0.5">
              <div class="flex items-center justify-between gap-2 mb-1.5">
                <span 
                  class="text-[0.68rem] font-semibold uppercase tracking-[0.1em] px-1.5 py-0.5 rounded-[var(--radius-sm)] border"
                  :class="idx === 0 ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/30' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)]'"
                >
                  #{{ idx + 1 }}
                </span>
                <span class="inline-flex items-center gap-1 text-[0.76rem] font-semibold text-[var(--text-primary)] tabular-nums">
                  <Heart :size="12" class="text-[var(--accent-gold)]" fill="currentColor" />
                  {{ book.wishlist_count }} {{ book.wishlist_count === 1 ? 'save' : 'saves' }}
                </span>
              </div>

              <h3 class="font-serif-classic font-bold text-[0.98rem] text-[var(--text-primary)] leading-snug line-clamp-2 mb-1" :title="book.title">
                {{ book.title }}
              </h3>
              <p class="text-[0.78rem] text-[var(--text-muted)] truncate mt-auto">
                {{ book.author || 'Unknown Author' }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Comprehensive Table of All Trending Books -->
      <section v-if="wishlistStore.popularBooks.length > 0" class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)] overflow-hidden">
        <div class="px-5 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 flex items-center justify-between">
          <h2 class="font-serif-classic text-[1.08rem] font-bold text-[var(--text-primary)]">All Trending Books</h2>
          <span class="text-[0.76rem] text-[var(--text-muted)] tabular-nums">{{ sortedBooks.length }} total</span>
        </div>
        
        <div class="overflow-x-auto">
          <table class="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr class="bg-[var(--bg-secondary)]/80 border-b border-[var(--border-color)] text-[0.7rem] font-semibold tracking-[0.08em] text-[var(--text-muted)] uppercase">
                <th class="py-3 px-4 w-20 text-center cursor-pointer hover:text-[var(--text-primary)] transition-colors select-none" @click="sortAscending = !sortAscending">
                  <div class="inline-flex items-center justify-center gap-1">
                    <span>Rank</span>
                    <ArrowUp v-if="sortAscending" :size="12" class="text-[var(--accent-primary)]" />
                    <ArrowDown v-else :size="12" class="text-[var(--accent-primary)]" />
                  </div>
                </th>
                <th class="py-3 px-4">Book Details</th>
                <th class="py-3 px-4">Category</th>
                <th class="py-3 px-4">Recent Users</th>
                <th class="py-3 px-5 text-right">Total Saves</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-color)] text-[0.86rem]">
              <tr v-for="book in paginatedBooks" :key="book.id" class="hover:bg-[var(--bg-card-hover)] transition-colors">
                <!-- Rank -->
                <td class="py-3 px-4 text-center">
                  <span class="inline-flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--bg-secondary)] border border-[var(--border-color)] font-semibold text-[0.78rem] text-[var(--text-primary)] tabular-nums">
                    {{ book.rank }}
                  </span>
                </td>
                
                <!-- Book Details -->
                <td class="py-3 px-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-12 rounded-[var(--radius-sm)] overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-color)] shrink-0">
                      <img v-if="book.cover_url" :src="book.cover_url" class="w-full h-full object-cover" />
                      <div v-else class="w-full h-full flex items-center justify-center text-[var(--text-muted)]"><BookOpen :size="14" /></div>
                    </div>
                    <div class="flex flex-col min-w-0">
                      <span class="font-semibold text-[var(--text-primary)] truncate max-w-[280px]">{{ book.title }}</span>
                      <span class="text-[0.75rem] text-[var(--text-muted)] truncate max-w-[280px]">{{ book.author || 'Unknown Author' }}</span>
                    </div>
                  </div>
                </td>
                
                <!-- Category -->
                <td class="py-3 px-4 whitespace-nowrap">
                  <span class="text-[0.72rem] font-medium text-[var(--text-secondary)] bg-[var(--bg-secondary)] border border-[var(--border-color)] px-2 py-0.5 rounded-[var(--radius-sm)]" :style="(localeStore.currentLang === 'km' && book.category_name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''">{{ (localeStore.currentLang === 'km' && book.category_name_km) ? book.category_name_km : (book.category_name || 'General') }}</span>
                </td>

                <!-- Recent Users -->
                <td class="py-3 px-4">
                  <div class="flex items-center gap-2">
                    <div class="flex -space-x-1.5">
                      <div v-for="user in book.recent_users?.slice(0, 3) || []" :key="user.id" class="w-6 h-6 rounded-full border-2 border-[var(--bg-card)] bg-[var(--bg-secondary)] overflow-hidden" :title="user.name">
                        <img v-if="user.photo" :src="user.photo" class="w-full h-full object-cover" @error="$event.target.style.display='none'" />
                        <div v-else class="w-full h-full bg-[var(--accent-primary)] text-white dark:text-[#12151A] flex items-center justify-center text-[0.58rem] font-semibold">
                          {{ user.name?.charAt(0).toUpperCase() }}
                        </div>
                      </div>
                    </div>
                    <span v-if="book.wishlist_count > 3" class="text-[0.72rem] font-medium text-[var(--text-muted)] tabular-nums">
                      +{{ book.wishlist_count - 3 }}
                    </span>
                    <span v-else-if="!book.recent_users || book.recent_users.length === 0" class="text-[0.8rem] text-[var(--text-muted)]">—</span>
                  </div>
                </td>

                <!-- Total Saves -->
                <td class="py-3 px-5 text-right whitespace-nowrap">
                  <span class="inline-flex items-center gap-1.5 bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 text-[var(--accent-gold)] px-2.5 py-0.5 rounded-[var(--radius-sm)] text-[0.78rem] font-semibold tabular-nums">
                    <Heart :size="12" fill="currentColor" />
                    {{ book.wishlist_count }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <!-- Pagination Controls -->
        <div v-if="totalPages > 1" class="px-5 py-3.5 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40 flex items-center justify-between">
          <div class="text-[0.8rem] text-[var(--text-muted)] tabular-nums">
            Showing <span class="font-semibold text-[var(--text-primary)]">{{ (currentPage - 1) * itemsPerPage + 1 }}</span> to <span class="font-semibold text-[var(--text-primary)]">{{ Math.min(currentPage * itemsPerPage, wishlistStore.popularBooks.length) }}</span> of <span class="font-semibold text-[var(--text-primary)]">{{ wishlistStore.popularBooks.length }}</span> entries
          </div>
          <div class="flex items-center gap-1.5">
            <button 
              @click="currentPage--" 
              :disabled="currentPage === 1"
              class="classic-btn-secondary px-3 h-8 text-[0.78rem] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Previous
            </button>
            <button 
              v-for="page in totalPages" 
              :key="page"
              @click="currentPage = page"
              class="w-8 h-8 rounded-[var(--radius-md)] text-[0.8rem] font-medium transition-colors flex items-center justify-center cursor-pointer tabular-nums"
              :class="currentPage === page ? 'classic-btn-primary' : 'bg-transparent text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'"
            >
              {{ page }}
            </button>
            <button 
              @click="currentPage++" 
              :disabled="currentPage === totalPages"
              class="classic-btn-secondary px-3 h-8 text-[0.78rem] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </section>

    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useWishlistStore } from '../../stores/wishlist';
import { useLocaleStore } from '../../stores/locale';
import { Heart, HeartOff, BookOpen, ArrowUp, ArrowDown } from 'lucide-vue-next';

const wishlistStore = useWishlistStore();
const localeStore = useLocaleStore();
const loading = ref(true);

const currentPage = ref(1);
const itemsPerPage = 10;
const sortAscending = ref(true);

const sortedBooks = computed(() => {
  const booksWithRank = wishlistStore.popularBooks.map((book, idx) => ({
    ...book,
    rank: idx + 1
  }));
  
  if (!sortAscending.value) {
    return [...booksWithRank].reverse();
  }
  return booksWithRank;
});

const totalPages = computed(() => {
  return Math.ceil(sortedBooks.value.length / itemsPerPage) || 1;
});

const paginatedBooks = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return sortedBooks.value.slice(start, end);
});

const top3 = computed(() => {
  return wishlistStore.popularBooks.slice(0, 3);
});

onMounted(async () => {
  // Fetch from store, taking advantage of caching. We force refresh if it's completely empty just in case.
  await wishlistStore.fetchPopularBooks(wishlistStore.popularBooks.length === 0);
  loading.value = false;
});
</script>
