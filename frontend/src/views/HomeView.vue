<template>
  <div class="w-full max-w-7xl mx-auto py-5 px-6 pb-12 max-sm:px-3 max-sm:py-3 max-sm:pb-16">
    <!-- Featured Books Hero Slider Banner (Swiper) -->
    <section v-if="booksStore.loading" class="relative mb-10 w-full h-[460px] sm:h-[380px] lg:h-[430px] rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)] animate-pulse flex items-center justify-center p-8 max-sm:p-4">
      <div class="w-full h-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-8 sm:gap-10">
        <div class="flex-1 w-full max-w-[560px] flex flex-col items-center sm:items-start text-center sm:text-left gap-4 order-2 sm:order-1">
          <div class="h-4 w-28 bg-[var(--bg-secondary)] rounded-[var(--radius-sm)]"></div>
          <div class="h-10 sm:h-12 w-full max-w-[420px] bg-[var(--bg-secondary)] rounded-[var(--radius-md)]"></div>
          <div class="h-8 sm:h-10 w-[75%] max-w-[320px] bg-[var(--bg-secondary)] rounded-[var(--radius-md)]"></div>
          <div class="flex gap-3 mt-2 w-full sm:w-auto justify-center sm:justify-start">
            <div class="h-10 w-32 bg-[var(--bg-secondary)] rounded-[var(--radius-md)]"></div>
            <div class="h-10 w-28 bg-[var(--bg-secondary)] rounded-[var(--radius-md)]"></div>
          </div>
        </div>
        <div class="w-[130px] sm:w-[175px] lg:w-[225px] aspect-[3/4] bg-[var(--bg-secondary)] rounded-[var(--radius-md)] shrink-0 order-1 sm:order-2"></div>
      </div>
    </section>
    <section v-else-if="featuredBooks.length > 0" class="relative mb-10 rounded-[var(--radius-xl)] overflow-hidden border border-[var(--border-color)] shadow-[var(--shadow-subtle)]">
      <Swiper
        :modules="swiperModules"
        :slides-per-view="1"
        :loop="true"
        :autoplay="{ delay: 6000, disableOnInteraction: false }"
        :pagination="{ clickable: true }"
        :navigation="true"
        class="w-full h-[470px] sm:h-[380px] lg:h-[430px] bg-[#161B24] custom-swiper"
      >
        <SwiperSlide v-for="(slide, idx) in featuredBooks" :key="slide.id" class="h-full">
          <div class="relative w-full h-full flex items-center justify-center overflow-hidden py-4 sm:py-0">
            <!-- Background Image -->
            <div class="absolute inset-0">
              <img :src="getLibraryBg(idx)" :alt="slide.title" class="w-full h-full object-cover opacity-35" />
              <div class="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#12161E]/95 via-[#12161E]/85 to-[#12161E]/55"></div>
            </div>
            
            <div class="relative z-10 flex flex-col sm:flex-row items-center justify-center sm:justify-between w-full h-full px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto gap-5 sm:gap-10">
              
              <!-- Left Content (Text) -->
              <div class="flex-1 max-w-[580px] flex flex-col items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 z-20 order-2 sm:order-1 w-full">
                <span class="inline-flex w-fit items-center gap-1.5 text-[var(--accent-primary)] text-[11px] font-semibold uppercase tracking-[0.14em] border-b border-[var(--accent-primary)]/50 pb-1">
                  <Award :size="13" /> {{ localeStore.t('featured') }}
                </span>
                <h2 class="font-serif-classic text-[#F5F2EB] text-[1.4rem] sm:text-3xl lg:text-[2.45rem] font-bold leading-[1.28] line-clamp-2 sm:line-clamp-3 max-sm:px-2">
                  {{ slide.title }}
                </h2>
                <p class="text-[#C8CDD5] text-[0.82rem] sm:text-[0.94rem] leading-[1.65] line-clamp-2 sm:line-clamp-3 max-w-[490px] max-sm:px-4">
                  {{ slide.description || localeStore.t('featuredDesc') }}
                </p>

                <div class="flex flex-row items-center justify-center sm:justify-start gap-3 mt-2 w-full sm:w-auto max-sm:px-4">
                  <button @click="openReaderModal(slide)" class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 bg-[var(--accent-primary)] text-white dark:text-[#12151A] rounded-[var(--radius-md)] font-semibold text-[0.86rem] hover:bg-[var(--accent-primary-hover)] transition-colors border border-[var(--accent-primary)] cursor-pointer">
                    <BookOpenCheck :size="15" /> {{ localeStore.t('readNow') }}
                  </button>
                  <button @click="openBorrowModal(slide)" class="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 bg-transparent border border-white/35 text-[#F5F2EB] rounded-[var(--radius-md)] font-medium text-[0.86rem] hover:bg-white/10 hover:border-white/60 transition-colors cursor-pointer disabled:opacity-45" :disabled="slide.copies_available <= 0">
                    <BookmarkPlus :size="15" /> {{ localeStore.t('borrow') }}
                  </button>
                </div>
              </div>

              <!-- Right Content (Book Cover) -->
              <div class="relative w-[128px] sm:w-[165px] md:w-[195px] lg:w-[225px] aspect-[3/4] shrink-0 cursor-pointer order-1 sm:order-2 group" @click="openReaderModal(slide)">
                <img :src="slide.cover_url || fallbackCover" class="w-full h-full object-cover rounded-[var(--radius-md)] shadow-[0_18px_36px_rgba(0,0,0,0.45)] border border-white/15 transition-transform duration-300 group-hover:scale-[1.02]" />
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>



    <!-- Search & Filter Controls Section -->
    <section class="mb-9 mt-6">
      <!-- Classic Search Input -->
      <div class="relative w-full max-w-2xl mb-7 mx-auto">
        <div class="flex items-center gap-3 px-4 py-2 rounded-[var(--radius-md)] bg-[var(--bg-input)] border border-[var(--border-color)] transition-colors duration-150" :class="{ 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-gold-soft)]': isSearchFocused || booksStore.searchQuery }">
          <Search :size="17" class="text-[var(--text-muted)] shrink-0 cursor-pointer" :class="{ 'text-[var(--accent-primary)]': isSearchFocused || booksStore.searchQuery }" @click="() => searchInputRef?.focus()" />
          <input 
            ref="searchInputRef"
            v-model="booksStore.searchQuery"
            @focus="isSearchFocused = true"
            @blur="handleSearchBlur"
            @input="handleSearch"
            type="text" 
            :placeholder="localeStore.t('searchPlaceholder')"
            class="flex-1 bg-transparent border-none outline-none text-[0.92rem] text-[var(--text-primary)] placeholder-[var(--text-muted)] py-1 px-0"
          />
          <span class="text-[0.68rem] font-medium text-[var(--text-muted)] bg-[var(--bg-secondary)] px-1.5 py-0.5 rounded-[var(--radius-sm)] border border-[var(--border-color)]">Ctrl K</span>
          <button v-if="booksStore.searchQuery" @click="clearSearch" class="bg-transparent border-none text-[var(--text-muted)] cursor-pointer p-1 hover:text-[var(--text-primary)] flex items-center" title="Clear Search">
            <X :size="15" />
          </button>
        </div>
      </div>

      <!-- Categories & Controls Row -->
      <div class="flex flex-col gap-2.5 w-full">
        <!-- Tier 1: Parent Catalogs Bar -->
        <div class="flex items-center justify-between gap-4 w-full border-b border-[var(--border-color)] pb-3">
          <div class="flex items-center gap-2 flex-1 min-w-0 max-sm:w-full">
            <button @click="scrollCategories('left')" class="inline-flex items-center justify-center w-8 h-8 rounded-[var(--radius-md)] bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer shrink-0 z-[2] transition-colors" title="Scroll Left">
              <ChevronLeft :size="15" />
            </button>

            <div 
              class="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden py-0.5 scroll-smooth flex-1 min-w-0 scrollbar-none" 
              ref="categoryScrollRef"
              @wheel.prevent="handleCategoryWheel"
            >
              <!-- All Books -->
              <button 
                @click="selectCategory('all')" 
                class="px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 max-sm:max-w-[160px] max-sm:truncate max-sm:px-3 max-sm:text-xs"
                :class="booksStore.selectedCategory === 'all' ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'"
              >
                {{ localeStore.t('allCategories') }}
              </button>

              <!-- Parent Categories -->
              <button 
                v-for="parent in rootCategories" 
                :key="parent.id"
                @click="selectParentCategory(parent.id)"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[var(--radius-md)] text-[0.83rem] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 max-sm:max-w-[180px] max-sm:truncate max-sm:px-3 max-sm:text-xs"
                :class="activeParentCategory?.id === parent.id ? 'classic-btn-primary' : 'bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'"
              >
                <span :style="(localeStore.currentLang === 'km' && parent.name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''">
                  {{ (localeStore.currentLang === 'km' && parent.name_km) ? parent.name_km : parent.name }}
                </span>
                <span class="opacity-60 text-[0.75rem] tabular-nums">({{ parent.total_book_count ?? parent.book_count ?? 0 }})</span>
                <ChevronDown v-if="booksStore.categories.some(c => String(c.parent_id) === String(parent.id))" :size="13" class="opacity-70 transition-transform duration-150" :class="activeParentCategory?.id === parent.id ? 'rotate-180' : ''" />
              </button>
            </div>

            <button @click="scrollCategories('right')" class="inline-flex items-center justify-center w-8 h-8 rounded-[var(--radius-md)] bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer shrink-0 z-[2] transition-colors" title="Scroll Right">
              <ChevronRight :size="15" />
            </button>
          </div>
        </div>

        <!-- Cascading Sub-Catalogs Bars -->
        <transition-group
          tag="div"
          class="flex flex-col gap-2 w-full"
          enter-active-class="transition duration-150 ease-out"
          enter-from-class="opacity-0 -translate-y-1"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-100 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-1"
        >
          <div
            v-for="tier in subCategoryTiers"
            :key="'tier-' + tier.parent.id"
            class="flex items-center gap-2 w-full pl-2 sm:pl-3 py-2 px-2.5 rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-secondary)]/70 transition-colors"
            :style="tier.level > 1 ? `margin-left: ${Math.min((tier.level - 1) * 12, 36)}px` : ''"
          >
            <!-- Label -->
            <div class="flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--accent-gold)] shrink-0 pl-1">
              <CornerDownRight :size="13" />
              <span class="hidden sm:inline">
                {{ tier.level === 1 ? 'Sub-Catalogs:' : `Sub of ${(localeStore.currentLang === 'km' && tier.parent.name_km) ? tier.parent.name_km : tier.parent.name}:` }}
              </span>
            </div>

            <!-- Scroll Left -->
            <button
              @click="scrollTier(tier.parent.id, 'left')"
              class="inline-flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)] bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer shrink-0 transition-colors"
              title="Scroll Left"
            >
              <ChevronLeft :size="13" />
            </button>

            <!-- Scrollable list -->
            <div
              class="flex items-center gap-1.5 overflow-x-auto overflow-y-hidden py-0.5 scroll-smooth flex-1 min-w-0 scrollbar-none"
              :ref="el => setTierScrollRef(tier.parent.id, el)"
              @wheel.prevent="e => handleTierWheel(tier.parent.id, e)"
            >
              <!-- "All in Parent" -->
              <button
                @click="selectCategory(tier.parent.id)"
                class="px-3 py-1 rounded-[var(--radius-sm)] text-[0.79rem] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                :class="tier.selectedChildId === 'all_in_parent' ? 'classic-btn-primary' : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'"
              >
                {{ localeStore.currentLang === 'km' ? 'ទាំងអស់ក្នុង ' + (tier.parent.name_km || tier.parent.name) : 'All in ' + tier.parent.name }}
                <span class="opacity-70 text-[0.73rem] ml-1 tabular-nums">({{ tier.parent.total_book_count ?? tier.parent.book_count ?? 0 }})</span>
              </button>

              <!-- Individual Sub-categories -->
              <button
                v-for="sub in tier.children"
                :key="sub.id"
                @click="selectCategory(sub.id)"
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-[var(--radius-sm)] text-[0.79rem] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                :class="tier.selectedChildId === sub.id ? 'classic-btn-primary' : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'"
              >
                <span :style="(localeStore.currentLang === 'km' && sub.name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''">
                  {{ (localeStore.currentLang === 'km' && sub.name_km) ? sub.name_km : sub.name }}
                </span>
                <span class="opacity-70 text-[0.73rem] tabular-nums">({{ sub.total_book_count ?? sub.book_count ?? 0 }})</span>
                <span v-if="hasChildren(sub.id)" class="text-[0.66rem] px-1 py-0.2 rounded-[var(--radius-sm)] font-semibold ml-0.5 opacity-80">
                  {{ getChildrenCount(sub.id) }} sub ▾
                </span>
              </button>
            </div>

            <!-- Scroll Right -->
            <button
              @click="scrollTier(tier.parent.id, 'right')"
              class="inline-flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)] bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer shrink-0 transition-colors"
              title="Scroll Right"
            >
              <ChevronRight :size="13" />
            </button>
          </div>
        </transition-group>
      </div>
    </section>

    <!-- Books Catalog Grid -->
    <section class="catalog-section">
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center flex-wrap gap-3">
          <div v-if="activeCategoryChain.length > 0" class="flex items-center flex-wrap gap-2">
            <template v-for="(cat, idx) in activeCategoryChain" :key="cat.id">
              <span v-if="idx > 0" class="text-[var(--text-muted)] select-none">›</span>
              <button
                @click="selectCategory(cat.id)"
                class="bg-transparent border-none p-0 cursor-pointer transition-colors font-serif-classic"
                :class="idx === activeCategoryChain.length - 1 ? 'text-[var(--accent-primary)] font-bold text-[1.25rem]' : 'text-[var(--text-primary)] hover:text-[var(--accent-primary)] font-semibold text-[1.1rem]'"
                :style="(localeStore.currentLang === 'km' && cat.name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''"
              >
                {{ (localeStore.currentLang === 'km' && cat.name_km) ? cat.name_km : cat.name }}
              </button>
            </template>
          </div>
          <h3 v-else class="font-serif-classic text-[1.35rem] font-bold text-[var(--text-primary)] tracking-tight">
            {{ booksStore.selectedCategory === 'wishlist' ? localeStore.t('mySavedWishlist') : localeStore.t('catalog') }}
          </h3>
          <span class="text-[0.74rem] font-medium text-[var(--text-secondary)] bg-[var(--bg-secondary)] px-2.5 py-0.5 rounded-[var(--radius-sm)] border border-[var(--border-color)] tabular-nums" v-if="!booksStore.loading">
            {{ displayedBooks.length }} {{ localeStore.t('books') }}
          </span>
          <button v-if="activeCategoryChain.length > 0" @click="selectCategory('all')" class="text-[0.8rem] text-[var(--accent-primary)] hover:underline font-medium ml-1 cursor-pointer bg-transparent border-none">
            {{ localeStore.currentLang === 'km' ? 'បង្ហាញទាំងអស់' : 'View All' }}
          </button>
        </div>
      </div>
      <div v-if="booksStore.loading" class="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6 max-sm:grid-cols-2 max-sm:gap-4 xl:grid-cols-5">
        <BookSkeleton v-for="i in 12" :key="i" />
      </div>

      <div v-else-if="displayedBooks.length === 0" class="flex flex-col items-center justify-center text-center p-14 text-[var(--text-muted)]">
        <Heart v-if="booksStore.selectedCategory === 'wishlist'" :size="48" color="#ef4444" class="mb-3" />
        <BookX v-else :size="48" class="text-[var(--text-muted)] mb-3" />
        <h3 class="text-lg font-bold text-[var(--text-primary)] mb-1">{{ booksStore.selectedCategory === 'wishlist' ? localeStore.t('emptyWishlist') : localeStore.t('noBooksFound') }}</h3>
        <p class="text-[var(--text-secondary)]">{{ booksStore.selectedCategory === 'wishlist' ? localeStore.t('emptyWishlistSub') : localeStore.t('noBooksSub') }}</p>
        <button @click="resetFilters" class="inline-flex items-center justify-center gap-2 font-semibold rounded-md transition-all duration-200 ease-out active:scale-95 bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] hover:bg-[var(--bg-card-hover)] hover:border-indigo-500 hover:-translate-y-px px-4 py-2 text-sm mt-4">{{ localeStore.t('resetFilters') }}</button>
      </div>

      <div v-else class="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6 max-sm:grid-cols-2 max-sm:gap-4 xl:grid-cols-5">
        <BookCard 
          v-for="book in paginatedBooks" 
          :key="book.id" 
          :book="book"
          @read="openReaderModal"
          @borrow="openBorrowModal"
          @toast="showToast"
        />
      </div>

      <!-- Smart Pagination Controls -->
      <div v-if="totalPages > 1 && !booksStore.loading" class="mt-14 flex flex-col items-center justify-center gap-4">
        <div class="flex items-center gap-2">
          <button 
            @click="goToPage(currentPage - 1)" 
            :disabled="currentPage === 1"
            class="flex items-center justify-center w-9 h-9 rounded-md bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
            title="Previous Page"
          >
            <ChevronLeft :size="18" />
          </button>
          
          <div class="flex items-center gap-1">
            <template v-for="(page, index) in visiblePages" :key="index">
              <span v-if="page === '...'" class="w-6 text-center text-[var(--text-muted)] select-none font-bold">...</span>
              <button 
                v-else
                @click="goToPage(page)"
                class="flex items-center justify-center w-9 h-9 rounded-[var(--radius-md)] text-[0.84rem] font-semibold transition-colors cursor-pointer tabular-nums"
                :class="currentPage === page ? 'classic-btn-primary' : 'bg-transparent border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:border-[var(--border-color)] hover:text-[var(--text-primary)]'"
              >
                {{ page }}
              </button>
            </template>
          </div>

          <button 
            @click="goToPage(currentPage + 1)" 
            :disabled="currentPage === totalPages"
            class="flex items-center justify-center w-9 h-9 rounded-md bg-transparent border border-[var(--border-color)] text-[var(--text-secondary)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]"
            title="Next Page"
          >
            <ChevronRight :size="18" />
          </button>
        </div>
        <div class="text-[0.85rem] text-[var(--text-secondary)] font-medium">
          {{ localeStore.t('showing') }} <strong class="text-[var(--text-primary)]">{{ (currentPage - 1) * itemsPerPage + 1 }}</strong> {{ localeStore.t('to') }} <strong class="text-[var(--text-primary)]">{{ Math.min(currentPage * itemsPerPage, displayedBooks.length) }}</strong> {{ localeStore.t('of') }} <strong class="text-[var(--text-primary)]">{{ displayedBooks.length }}</strong> {{ localeStore.t('entries') }}
        </div>
      </div>
    </section>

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
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue';
import { useBooksStore } from '../stores/books';
import { useAuthStore } from '../stores/auth';
import { useLocaleStore } from '../stores/locale';
import { useWishlistStore } from '../stores/wishlist';
import { useToastStore } from '../stores/toast';
import { useRouter, useRoute } from 'vue-router';
import BookCard from '../components/BookCard.vue';
import BookSkeleton from '../components/BookSkeleton.vue';
import ReaderModal from '../components/ReaderModal.vue';
import BorrowModal from '../components/BorrowModal.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { 
  Award, Search, X, CheckCircle2, Loader2, BookX, Heart, Bell, Globe,
  ChevronLeft, ChevronRight, ChevronDown, CornerDownRight, BookOpenCheck, BookmarkPlus 
} from 'lucide-vue-next';

const swiperModules = [Autoplay, Pagination, Navigation];
const booksStore = useBooksStore();
const authStore = useAuthStore();
const localeStore = useLocaleStore();
const wishlistStore = useWishlistStore();
const toastStore = useToastStore();
const router = useRouter();
const route = useRoute();

const displayedBooks = computed(() => {
  if (booksStore.selectedCategory === 'wishlist') {
    return booksStore.books.filter(b => wishlistStore.isInWishlist(b.id));
  }
  return booksStore.books;
});

const currentPage = ref(parseInt(route.query.page, 10) || 1);
const itemsPerPage = 15;

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(displayedBooks.value.length / itemsPerPage));
});

const visiblePages = computed(() => {
  const total = totalPages.value;
  const current = currentPage.value;
  const delta = 1; // Number of pages to show before and after current
  
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  
  const range = [];
  const rangeWithDots = [];
  let l;
  
  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      range.push(i);
    }
  }
  
  for (let i of range) {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1);
      } else if (i - l !== 1) {
        rangeWithDots.push('...');
      }
    }
    rangeWithDots.push(i);
    l = i;
  }
  
  return rangeWithDots;
});

function goToPage(page) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    router.replace({
      query: {
        ...route.query,
        page: page > 1 ? String(page) : undefined
      }
    });
  }
}

watch(() => route.query.page, (newPage) => {
  const p = parseInt(newPage, 10) || 1;
  if (p !== currentPage.value) {
    currentPage.value = p;
  }
});

const paginatedBooks = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return displayedBooks.value.slice(start, end);
});

watch(() => [booksStore.selectedCategory, booksStore.searchQuery], (newVal, oldVal) => {
  if (oldVal && (newVal[0] !== oldVal[0] || newVal[1] !== oldVal[1])) {
    if (currentPage.value !== 1) {
      currentPage.value = 1;
      router.replace({
        query: {
          ...route.query,
          page: undefined
        }
      });
    }
  }
});

function showToast(msg) {
  toastMessage.value = msg;
  setTimeout(() => {
    if (toastMessage.value === msg) toastMessage.value = '';
  }, 4000);
}

const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

// Curated atmospheric & aesthetic library architecture background photos for the featured banner card
const libraryBgs = [
  'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80'
];

function getLibraryBg(idx) {
  return libraryBgs[idx % libraryBgs.length];
}
const selectedBook = ref(null);
const isReaderOpen = ref(false);
const isBorrowOpen = ref(false);
const toastMessage = ref('');

// Category Scroll Control
const categoryScrollRef = ref(null);
const tierScrollRefs = reactive({});

function setTierScrollRef(parentId, el) {
  if (el) tierScrollRefs[parentId] = el;
}

function scrollTier(parentId, direction) {
  const el = tierScrollRefs[parentId];
  if (!el) return;
  const scrollAmount = direction === 'left' ? -220 : 220;
  el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

function handleTierWheel(parentId, e) {
  const el = tierScrollRefs[parentId];
  if (el && e.deltaY !== 0) {
    el.scrollLeft += e.deltaY;
  }
}

function hasChildren(catId) {
  return booksStore.categories.some(c => String(c.parent_id) === String(catId));
}

function getChildrenCount(catId) {
  return booksStore.categories.filter(c => String(c.parent_id) === String(catId)).length;
}

// Hierarchical Category Navigation
const rootCategories = computed(() => {
  return booksStore.categories.filter(c => !c.parent_id);
});

// Full active category chain from root to selected item
const activeCategoryChain = computed(() => {
  if (!booksStore.selectedCategory || booksStore.selectedCategory === 'all' || booksStore.selectedCategory === 'wishlist') {
    return [];
  }
  const chain = [];
  let curr = booksStore.categories.find(c => String(c.id) === String(booksStore.selectedCategory));
  while (curr) {
    chain.unshift(curr);
    if (!curr.parent_id) break;
    curr = booksStore.categories.find(c => String(c.id) === String(curr.parent_id));
  }
  return chain;
});

const activeParentCategory = computed(() => {
  return activeCategoryChain.value[0] || null;
});

// Dynamic cascading tiers: for each category in the active chain that has children, display a tier
const subCategoryTiers = computed(() => {
  const tiers = [];
  for (let i = 0; i < activeCategoryChain.value.length; i++) {
    const parentCat = activeCategoryChain.value[i];
    const children = booksStore.categories.filter(c => String(c.parent_id) === String(parentCat.id));
    if (children.length > 0) {
      const nextActive = activeCategoryChain.value[i + 1];
      const isParentItselfSelected = String(booksStore.selectedCategory) === String(parentCat.id);

      tiers.push({
        parent: parentCat,
        level: i + 1,
        children: children,
        selectedChildId: nextActive ? nextActive.id : (isParentItselfSelected ? 'all_in_parent' : null)
      });
    }
  }
  return tiers;
});

function selectParentCategory(parentId) {
  booksStore.selectedCategory = parentId;
  if (currentPage.value !== 1) {
    currentPage.value = 1;
    router.replace({
      query: {
        ...route.query,
        page: undefined
      }
    });
  }
  booksStore.fetchBooks();
}

function scrollCategories(direction) {
  if (!categoryScrollRef.value) return;
  const scrollAmount = direction === 'left' ? -220 : 220;
  categoryScrollRef.value.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}

function handleCategoryWheel(e) {
  if (categoryScrollRef.value && e.deltaY !== 0) {
    categoryScrollRef.value.scrollLeft += e.deltaY;
  }
}



// Spotlight Search State
const isSearchFocused = ref(false);

const featuredBooks = computed(() => {
  if (!booksStore.masterBooks || booksStore.masterBooks.length === 0) return [];
  const manualFeatured = booksStore.masterBooks.filter(b => b.is_featured === 1 || b.is_featured === true);
  if (manualFeatured.length > 0) {
    return manualFeatured;
  }
  return booksStore.masterBooks.slice(0, 5);
});

let searchTimeout;

const searchInputRef = ref(null);

function handleGlobalKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    if (searchInputRef.value) {
      searchInputRef.value.focus();
    }
  }
}

onMounted(() => {
  if (!booksStore.selectedCategory) {
    booksStore.selectedCategory = 'all';
  }
  booksStore.fetchCategories();
  booksStore.fetchBooks();
  window.addEventListener('keydown', handleGlobalKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleGlobalKeydown);
});

function handleSearchBlur() {
  setTimeout(() => {
    isSearchFocused.value = false;
  }, 200);
}

function handleSearch() {
  // Search is handled instantly via client-side computed property
}

function clearSearch() {
  booksStore.searchQuery = '';
  booksStore.fetchBooks();
}

function selectCategory(catId) {
  booksStore.selectedCategory = catId;
  if (currentPage.value !== 1) {
    currentPage.value = 1;
    router.replace({
      query: {
        ...route.query,
        page: undefined
      }
    });
  }
  booksStore.fetchBooks();
}

function resetFilters() {
  booksStore.searchQuery = '';
  booksStore.selectedCategory = 'all';
  booksStore.availableOnly = false;
  if (currentPage.value !== 1) {
    currentPage.value = 1;
    router.replace({
      query: {
        ...route.query,
        page: undefined
      }
    });
  }
  booksStore.fetchBooks();
}

function openReaderModal(book) {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to read books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  router.push(`/read/${book.id}`);
}

function openBorrowModal(book) {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to borrow books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  selectedBook.value = book;
  isBorrowOpen.value = true;
}

function openBorrowFromReader(book) {
  isReaderOpen.value = false;
  openBorrowModal(book);
}

function handleBorrowSuccess() {
  booksStore.fetchBooks();
}
</script>

<style scoped>
/* Swiper Premium Customization */
.custom-swiper {
  --swiper-theme-color: #ffffff;
  /* Change this to transparent so the default font-icon is invisible */
  --swiper-navigation-color: transparent; 
  --swiper-navigation-size: 18px;
}

/* Custom Navigation Arrows */
.custom-swiper :deep(.swiper-button-next),
.custom-swiper :deep(.swiper-button-prev) {
  width: 38px;
  height: 38px;
  background-color: rgba(18, 22, 30, 0.55);
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: background-color 0.2s ease, border-color 0.2s ease;
  margin: 0 12px;
  background-size: 16px !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}

.custom-swiper :deep(.swiper-button-next) {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F5F2EB' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 18l6-6-6-6'/%3E%3C/svg%3E");
}

.custom-swiper :deep(.swiper-button-prev) {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23F5F2EB' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15 18l-6-6 6-6'/%3E%3C/svg%3E");
}

.custom-swiper :deep(.swiper-button-next):hover,
.custom-swiper :deep(.swiper-button-prev):hover {
  background-color: rgba(18, 22, 30, 0.85);
  border-color: rgba(255, 255, 255, 0.45);
}

/* Hide Default Swiper Icons Completely */
.custom-swiper :deep(.swiper-button-next::after),
.custom-swiper :deep(.swiper-button-prev::after) {
  content: '' !important;
  display: none !important;
}

/* Custom Pagination Dots */
.custom-swiper :deep(.swiper-pagination-bullet) {
  width: 7px;
  height: 7px;
  background: rgba(245, 242, 235, 0.35);
  opacity: 1;
  transition: width 0.25s ease, background-color 0.25s ease;
  margin: 0 4px !important;
}

.custom-swiper :deep(.swiper-pagination-bullet-active) {
  width: 24px;
  border-radius: 2px;
  background: var(--accent-primary);
}

.custom-swiper :deep(.swiper-pagination-bullets) {
  bottom: 20px !important;
}

/* Hide navigation arrows on mobile */
@media (max-width: 768px) {
  .custom-swiper :deep(.swiper-button-next),
  .custom-swiper :deep(.swiper-button-prev) {
    display: none !important;
  }
}
</style>