<template>
  <main class="flex-1 py-8 px-10 pb-20 flex-1 min-w-0 max-w-none relative print:w-full print:px-0 print:py-0 print:pb-0">
    <!-- Decorative Background Glow -->
    <div class="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-[var(--accent-primary)]/10 to-transparent pointer-events-none -z-10"></div>
    
    <header class="mb-10 flex flex-col gap-3 relative z-10">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-primary)] flex items-center justify-center text-white shadow-lg shadow-none">
          <Settings :size="20" />
        </div>
        <h1 class="text-[2.2rem] font-extrabold tracking-tight text-[var(--text-primary)]">System Settings</h1>
      </div>
      <p class="text-[1rem] text-[var(--text-secondary)] font-medium max-w-2xl leading-relaxed">Configure global variables, application limits, and system-wide behaviors.</p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <!-- Borrowing Duration Setting -->
      <div class="bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/60 dark:border-slate-700/50 rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative z-10 flex flex-col transition-all duration-300 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)]">
        <div class="flex items-start justify-between mb-4">
          <div class="flex flex-col">
            <h3 class="text-[1.1rem] font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Calendar :size="18" class="text-[var(--accent-primary)]" />
              Borrowing Durations
            </h3>
            <p class="text-[0.85rem] text-[var(--text-secondary)] mt-1">Select the allowed time students can borrow physical books.</p>
          </div>
        </div>

        <div class="mt-4 flex-1">
          <label class="block text-[0.8rem] font-bold text-[var(--text-primary)] mb-2 uppercase tracking-wider">Configured Options</label>
          <div class="flex flex-wrap gap-2 mb-4 min-h-[40px]">
            <div v-for="(day, index) in localDurations" :key="index" class="relative group">
              <span class="flex items-center justify-center bg-[var(--bg-secondary)] dark:bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] dark:text-[var(--accent-primary)] font-bold px-3 py-1.5 rounded-lg border border-[var(--border-color)] dark:border-[var(--border-color)] text-[0.9rem] min-w-[3rem]">
                {{ formatDuration(day) }}
              </span>
              <button @click="removeDuration(index)" class="absolute -top-2 -right-2 w-5 h-5 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:scale-110 active:scale-95 cursor-pointer">
                <X :size="12" stroke-width="3" />
              </button>
            </div>
          </div>
          
          <div class="flex gap-2">
            <input 
              v-model.number="newDuration" 
              type="number" 
              placeholder="e.g. 7" 
              class="w-24 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-[0.9rem] font-medium text-[var(--text-primary)] outline-none focus:border-[var(--border-color)] transition-colors"
              @keyup.enter="addDuration"
            />
            <select v-model="newDurationUnit" class="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-[0.9rem] font-medium text-[var(--text-primary)] outline-none focus:border-[var(--border-color)] transition-colors">
              <option value="m">Minutes</option>
              <option value="d">Days</option>
            </select>
            <button @click="addDuration" class="bg-[var(--accent-primary)] hover:bg-[var(--accent-primary)] text-white px-4 rounded-xl text-[0.9rem] font-bold shadow-md shadow-none transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer">Add</button>
          </div>
        </div>

      </div>
      
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useSettingsStore } from '../../stores/settings';
import { useToastStore } from '../../stores/toast';
import { Settings, Calendar, Save, Loader2, X } from 'lucide-vue-next';

const settingsStore = useSettingsStore();
const toastStore = useToastStore();

const localDurations = ref([]);
const newDuration = ref('');
const newDurationUnit = ref('d');
const loading = ref(false);

onMounted(async () => {
  await settingsStore.fetchSettings();
  // Clone to local state for editing
  localDurations.value = [...settingsStore.borrowingDurations];
});

function addDuration() {
  if (newDuration.value && newDuration.value > 0) {
    const valStr = `${newDuration.value}${newDurationUnit.value}`;
    if (!localDurations.value.includes(valStr)) {
      localDurations.value.push(valStr);
      saveDurations();
    }
    newDuration.value = '';
  }
}

function formatDuration(val) {
  const str = String(val);
  if (str.endsWith('m')) return `${str.replace('m', '')} Mins`;
  if (str.endsWith('d')) return `${str.replace('d', '')} Days`;
  return `${str} Days`; // legacy support
}

function removeDuration(index) {
  localDurations.value.splice(index, 1);
  saveDurations();
}

async function saveDurations() {
  if (localDurations.value.length === 0) {
    toastStore.showError('You must have at least one duration option!', 'Invalid');
    return;
  }
  loading.value = true;
  try {
    await settingsStore.updateSetting('borrowing_durations', localDurations.value);
    toastStore.showSuccess('Borrowing durations updated successfully!', 'Saved');
  } catch (err) {
    toastStore.showError('Failed to save settings: ' + err.message);
  } finally {
    loading.value = false;
  }
}
</script>
