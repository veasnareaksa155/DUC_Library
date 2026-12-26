<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-[99999] flex items-center justify-center p-4 animate-fade-in" @click.self="$emit('close')">
    <div class="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-panel)] overflow-hidden">
      <header class="flex justify-between items-center px-5 py-4 border-b border-[var(--border-color)]">
        <h2 class="font-serif-classic text-[1.15rem] font-bold text-[var(--text-primary)] tracking-tight">{{ localeStore.t('borrowTitle') }}</h2>
        <button @click="$emit('close')" class="bg-transparent border-none text-[var(--text-muted)] cursor-pointer hover:text-[var(--text-primary)] transition-colors"><X :size="18" /></button>
      </header>

      <div class="px-5 py-5">
        <div class="flex gap-4 p-3 bg-[var(--bg-secondary)] rounded-[var(--radius-md)] border border-[var(--border-color)] mb-6">
          <img :src="book?.cover_url || fallbackCover" :alt="book?.title" class="w-[50px] h-[74px] object-contain rounded-[var(--radius-sm)] bg-[var(--bg-card)] border border-[var(--border-color)]" />
          <div class="flex flex-col justify-center">
            <h3 class="font-serif-classic text-[0.95rem] font-bold mb-0.5 text-[var(--text-primary)] leading-tight">{{ book?.title }}</h3>
            <p class="text-[0.8rem] text-[var(--text-secondary)] mb-1.5">By {{ book?.author }}</p>
            <span class="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold text-[var(--success)]"><span class="w-1.5 h-1.5 rounded-full bg-[var(--success)]"></span>{{ book?.copies_available }} {{ localeStore.t('available') }}</span>
          </div>
        </div>

        <div class="mb-5">
          <label class="block text-[0.75rem] font-semibold uppercase tracking-[0.08em] mb-2.5 text-[var(--text-secondary)]">{{ localeStore.t('selectDuration') }}</label>
          <div class="grid grid-cols-4 gap-2">
            <button 
              v-for="d in settingsStore.borrowingDurations" 
              :key="d"
              @click="selectedDays = d"
              class="h-9 rounded-[var(--radius-md)] font-semibold text-[0.8rem] transition-colors cursor-pointer"
              :class="selectedDays === d ? 'classic-btn-primary' : 'bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'"
            >
              {{ formatDuration(d) }}
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between p-3.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-[var(--radius-md)] text-[0.84rem] text-[var(--text-primary)]">
          <div class="flex items-center gap-2 text-[var(--text-secondary)] font-medium">
            <Calendar :size="15" />
            <span>{{ localeStore.t('expectedReturn') }}</span>
          </div>
          <strong class="font-semibold text-[var(--text-primary)] tabular-nums">{{ calculatedDueDate }}</strong>
        </div>

      </div>

      <footer class="flex justify-end gap-2.5 px-5 py-3.5 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <button @click="$emit('close')" class="classic-btn-secondary h-9 px-4 text-[0.84rem] cursor-pointer">{{ localeStore.t('cancel') }}</button>
        <button @click="handleConfirm" class="classic-btn-primary h-9 px-5 text-[0.84rem] cursor-pointer flex items-center gap-1.5 disabled:opacity-50" :disabled="loading">
          <BookmarkPlus :size="15" />
          {{ loading ? localeStore.t('submitting') : localeStore.t('confirmRequest') }}
        </button>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useBorrowingsStore } from '../stores/borrowings';
import { useLocaleStore } from '../stores/locale';
import { useToastStore } from '../stores/toast';
import { useSettingsStore } from '../stores/settings';
import { X, Calendar, BookmarkPlus } from 'lucide-vue-next';

const props = defineProps({
  isOpen: Boolean,
  book: Object
});

const emit = defineEmits(['close', 'success']);

const borrowingsStore = useBorrowingsStore();
const localeStore = useLocaleStore();
const toastStore = useToastStore();
const settingsStore = useSettingsStore();
const selectedDays = ref(14);
const loading = ref(false);

import { onMounted, watch, toRef } from 'vue';
import { useModalScrollLock } from '../composables/useModalScrollLock';

useModalScrollLock(toRef(props, 'isOpen'));

onMounted(() => {
  settingsStore.fetchSettings().then(() => {
    if (!settingsStore.borrowingDurations.includes(selectedDays.value)) {
      selectedDays.value = settingsStore.borrowingDurations[0] || 14;
    }
  });
});

watch(() => props.isOpen, async (open) => {
  if (open) {
    // Fetch fresh settings every time the modal opens to guarantee immediate updates
    await settingsStore.fetchSettings();
    if (!settingsStore.borrowingDurations.includes(selectedDays.value)) {
      selectedDays.value = settingsStore.borrowingDurations[0] || 14;
    }
  }
});

const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const calculatedDueDate = computed(() => {
  const date = new Date();
  const durationStr = String(selectedDays.value).toLowerCase();
  
  if (durationStr.endsWith('m')) {
    const mins = parseInt(durationStr.replace('m', ''));
    date.setMinutes(date.getMinutes() + mins);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } else if (durationStr.endsWith('d')) {
    const d = parseInt(durationStr.replace('d', ''));
    date.setDate(date.getDate() + d);
  } else {
    date.setDate(date.getDate() + parseInt(selectedDays.value));
  }
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
});

function formatDuration(val) {
  const str = String(val);
  if (str.endsWith('m')) return `${str.replace('m', '')} Mins`;
  if (str.endsWith('d')) return `${str.replace('d', '')} Days`;
  return `${str} Days`;
}

async function handleConfirm() {
  if (!props.book) return;
  loading.value = true;
  try {
    const res = await borrowingsStore.requestBorrow(props.book.id, selectedDays.value);
    toastStore.showSuccess(res.message || 'Book borrowing request submitted successfully!', 'Request Sent');
    emit('success', res.message);
    emit('close');
  } catch (err) {
    toastStore.showError(err.message || 'Failed to request borrow.', 'Action Denied');
    emit('close');
  } finally {
    loading.value = false;
  }
}
</script>

