<template>
  <div class="group flex flex-col h-full bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] overflow-hidden transition-colors duration-200 hover:border-[var(--border-strong)]">
    
    <!-- Cover Image Section -->
    <div class="p-3 pb-0">
      <div @click="goToDetails" class="relative w-full aspect-[4/5] bg-[var(--bg-secondary)] rounded-[var(--radius-md)] overflow-hidden cursor-pointer flex items-center justify-center p-4">
        
        <img :src="book.cover_url || fallbackCover" :alt="book.title" class="h-[94%] w-auto object-contain shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition-transform duration-300 group-hover:scale-[1.02]" loading="lazy" decoding="async" />

        <!-- Wishlist Heart Button -->
        <button 
          @click.stop="handleWishlistToggle" 
          class="absolute top-2 right-2 h-7 px-1.5 min-w-[28px] rounded-[var(--radius-sm)] bg-[var(--bg-card)]/95 border border-[var(--border-color)] text-[var(--text-muted)] flex items-center justify-center gap-1 cursor-pointer z-10 transition-colors hover:text-[var(--danger)] hover:border-[var(--danger)]/40"
          :class="{ '!text-[var(--danger)]': isSaved }"
          :title="isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'"
        >
          <Heart :size="13" :fill="isSaved ? 'currentColor' : 'none'" />
          <span v-if="book.wishlist_count > 0" class="text-[0.7rem] font-semibold tabular-nums">{{ book.wishlist_count }}</span>
        </button>
        
        <!-- Availability Indicator -->
        <div class="absolute bottom-2 right-2 inline-flex items-center gap-1.5 bg-[var(--bg-card)]/95 border border-[var(--border-color)] text-[var(--text-primary)] px-2 py-0.5 rounded-[var(--radius-sm)] z-10 text-[0.68rem] font-semibold tabular-nums">
          <span class="w-1.5 h-1.5 rounded-full" :class="book.copies_available > 0 ? 'bg-[var(--success)]' : 'bg-[var(--danger)]'"></span>
          {{ book.copies_available > 0 ? book.copies_available : 'Out' }}
        </div>
      </div>
    </div>

    <!-- Details Section -->
    <div class="p-3.5 pt-3 flex flex-col flex-1">
      <div class="text-[0.64rem] font-semibold uppercase tracking-[0.09em] text-[var(--accent-gold)] mb-1 line-clamp-1" :style="(localeStore.currentLang === 'km' && book.category_name_km) ? 'font-family: \'Siemreab\', sans-serif;' : ''">
        {{ (localeStore.currentLang === 'km' && book.category_name_km) ? book.category_name_km : (book.category_name || 'General') }}
      </div>
      <h3 @click="goToDetails" class="font-serif-classic text-[0.92rem] font-bold text-[var(--text-primary)] leading-[1.45] mb-3.5 line-clamp-2 cursor-pointer hover:text-[var(--accent-primary)] transition-colors" :title="book.title">{{ book.title }}</h3>

      <!-- Action Buttons -->
      <div class="flex items-center gap-2 mt-auto pt-2 border-t border-[var(--border-color)]">
        <button @click.stop="handleRead" class="classic-btn-primary flex-1 inline-flex whitespace-nowrap items-center justify-center gap-1.5 px-2 py-1.5 text-[0.78rem] cursor-pointer">
          <BookOpenCheck :size="14" class="shrink-0" />
          <span class="truncate">{{ localeStore.t('read') || 'Read' }}</span>
        </button>
        <button 
          @click.stop="handleBorrow" 
          class="classic-btn-secondary flex-1 inline-flex whitespace-nowrap items-center justify-center gap-1.5 px-2 py-1.5 text-[0.78rem] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
          :disabled="book.copies_available <= 0"
        >
          <BookmarkPlus :size="14" class="shrink-0" />
          <span class="truncate">{{ localeStore.t('borrow') || 'Borrow' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useLocaleStore } from '../stores/locale';
import { useWishlistStore } from '../stores/wishlist';
import { useAuthStore } from '../stores/auth';
import { Heart, BookOpenCheck, BookmarkPlus } from 'lucide-vue-next';

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['read', 'borrow', 'toast']);

import { useToastStore } from '../stores/toast';

const router = useRouter();
const localeStore = useLocaleStore();
const wishlistStore = useWishlistStore();
const toastStore = useToastStore();
const authStore = useAuthStore();
const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const isSaved = computed(() => wishlistStore.isInWishlist(props.book.id));

async function handleWishlistToggle() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to add to wishlist!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  const added = await wishlistStore.toggleWishlist(props.book.id);
  toastStore.showWishlist(props.book.title, added);
}

function handleRead() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to read books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  emit('read', props.book);
}

function handleBorrow() {
  if (!authStore.isAuthenticated) {
    toastStore.show('Login is required to borrow books!', { type: 'error', title: 'Authentication Required' });
    return;
  }
  emit('borrow', props.book);
}

function truncateText(text, length) {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
}

function goToDetails() {
  router.push(`/book/${props.book.id}`);
}
</script>


