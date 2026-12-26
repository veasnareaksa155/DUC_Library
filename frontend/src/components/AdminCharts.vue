<template>
  <div class="grid grid-cols-[1.6fr_1fr] max-lg:grid-cols-1 gap-4 mb-7">
    <!-- Bar Chart: Monthly Activity Trends -->
    <div class="p-6 flex flex-col bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
      <div class="flex justify-between items-start mb-5">
        <div>
          <h3 class="font-serif-classic text-[1.1rem] font-bold text-[var(--text-primary)]">Monthly Borrowing & Return Trends</h3>
          <p class="text-[0.78rem] text-[var(--text-muted)]">Annual borrowing activity breakdown (2026)</p>
        </div>
        <div class="flex gap-3.5 text-[0.78rem] text-[var(--text-secondary)]">
          <span class="flex items-center gap-1.5 font-medium"><span class="w-2 h-2 rounded-full inline-block bg-[var(--accent-primary)]"></span> Borrowed</span>
          <span class="flex items-center gap-1.5 font-medium"><span class="w-2 h-2 rounded-full inline-block bg-[var(--success)]"></span> Returned</span>
        </div>
      </div>

      <div class="w-full h-[200px]">
        <svg viewBox="0 0 500 180" class="w-full h-full">
          <!-- Horizontal Grid lines -->
          <line x1="30" y1="30" x2="480" y2="30" class="stroke-[rgba(125,125,125,0.12)] [stroke-dasharray:4_4]" />
          <line x1="30" y1="75" x2="480" y2="75" class="stroke-[rgba(125,125,125,0.12)] [stroke-dasharray:4_4]" />
          <line x1="30" y1="120" x2="480" y2="120" class="stroke-[rgba(125,125,125,0.12)] [stroke-dasharray:4_4]" />
          <line x1="30" y1="150" x2="480" y2="150" class="stroke-[var(--border-color)] stroke-[1.5]" />

          <!-- Monthly Bar Groups (Jan to Dec) -->
          <g v-for="(m, i) in monthlyData" :key="i" :transform="`translate(${45 + i * 36}, 0)`">
            <!-- Borrowed Bar -->
            <rect 
              :x="0" 
              :y="150 - (m.borrowed ? Math.max(8, (m.borrowed / (maxVal || 1)) * 120) : 0)" 
              width="11" 
              :height="m.borrowed ? Math.max(8, (m.borrowed / (maxVal || 1)) * 120) : 0" 
              rx="2"
              class="transition-opacity duration-200 hover:opacity-80 hover:cursor-pointer"
              style="fill: var(--accent-primary);"
            >
              <title>{{ m.month }}: {{ m.borrowed }} Borrowed</title>
            </rect>

            <!-- Returned Bar -->
            <rect 
              :x="13" 
              :y="150 - (m.returned ? Math.max(8, (m.returned / (maxVal || 1)) * 120) : 0)" 
              width="11" 
              :height="m.returned ? Math.max(8, (m.returned / (maxVal || 1)) * 120) : 0" 
              rx="2"
              class="transition-opacity duration-200 hover:opacity-80 hover:cursor-pointer"
              style="fill: var(--success);"
            >
              <title>{{ m.month }}: {{ m.returned }} Returned</title>
            </rect>

            <!-- Month Label -->
            <text :x="11" y="168" text-anchor="middle" class="text-[10px] fill-[var(--text-muted)] font-medium">{{ m.month }}</text>
          </g>
        </svg>
      </div>
    </div>

    <!-- Doughnut Chart & Category Breakdown -->
    <div class="p-6 flex flex-col bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
      <div class="flex justify-between items-start mb-5">
        <div>
          <h3 class="font-serif-classic text-[1.1rem] font-bold text-[var(--text-primary)]">Borrowing Status Distribution</h3>
          <p class="text-[0.78rem] text-[var(--text-muted)]">Real-time status metrics of all requests</p>
        </div>
      </div>

      <div class="flex items-center gap-6 my-auto">
        <div class="relative w-[120px] h-[120px] shrink-0">
          <svg viewBox="0 0 100 100" class="w-full h-full -rotate-90">
            <circle 
              cx="50" cy="50" r="38" 
              fill="none" 
              stroke="rgba(125,125,125,0.12)" 
              stroke-width="11" 
            />
            <!-- Approved Arc -->
            <circle 
              cx="50" cy="50" r="38" 
              fill="none" 
              stroke="#2B5B84" 
              stroke-width="11" 
              :stroke-dasharray="`${statusPercent.approved * 2.38} 238`"
              stroke-dashoffset="0"
              class="transition-all duration-500"
            />
            <!-- Returned Arc -->
            <circle 
              cx="50" cy="50" r="38" 
              fill="none" 
              stroke="#1E6B52" 
              stroke-width="11" 
              :stroke-dasharray="`${statusPercent.returned * 2.38} 238`"
              :stroke-dashoffset="`-${statusPercent.approved * 2.38}`"
              class="transition-all duration-500"
            />
            <!-- Pending Arc -->
            <circle 
              cx="50" cy="50" r="38" 
              fill="none" 
              stroke="#B4832E" 
              stroke-width="11" 
              :stroke-dasharray="`${statusPercent.pending * 2.38} 238`"
              :stroke-dashoffset="`-${(statusPercent.approved + statusPercent.returned) * 2.38}`"
              class="transition-all duration-500"
            />
          </svg>
          <div class="absolute inset-0 flex flex-col items-center justify-center">
            <span class="font-serif-classic text-[1.4rem] font-bold leading-none tabular-nums">{{ totalCount }}</span>
            <span class="text-[0.65rem] text-[var(--text-muted)] uppercase tracking-wider mt-0.5">Total</span>
          </div>
        </div>

        <div class="flex flex-col gap-2.5 flex-1">
          <div class="flex items-center gap-2 text-[0.84rem]">
            <span class="w-2 h-2 rounded-full inline-block bg-[var(--info)]"></span>
            <span class="text-[var(--text-secondary)] flex-1">Approved</span>
            <span class="font-semibold text-[var(--text-primary)] tabular-nums">{{ stats?.active_borrowings || 0 }}</span>
          </div>

          <div class="flex items-center gap-2 text-[0.84rem]">
            <span class="w-2 h-2 rounded-full inline-block bg-[var(--warning)]"></span>
            <span class="text-[var(--text-secondary)] flex-1">Pending</span>
            <span class="font-semibold text-[var(--text-primary)] tabular-nums">{{ stats?.pending_requests || 0 }}</span>
          </div>

          <div class="flex items-center gap-2 text-[0.84rem]">
            <span class="w-2 h-2 rounded-full inline-block bg-[var(--success)]"></span>
            <span class="text-[var(--text-secondary)] flex-1">Returned</span>
            <span class="font-semibold text-[var(--text-primary)] tabular-nums">{{ returnedCount }}</span>
          </div>

          <div class="flex items-center gap-2 text-[0.84rem]">
            <span class="w-2 h-2 rounded-full inline-block bg-[var(--danger)]"></span>
            <span class="text-[var(--text-secondary)] flex-1">Overdue</span>
            <span class="font-semibold text-[var(--text-primary)] tabular-nums">{{ stats?.overdue_count || 0 }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Unified Single Live & Periodic Library Analytics Card -->
    <div class="p-6 flex flex-col bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)] col-span-full mt-2">
      <div class="flex justify-between items-start mb-5 flex-wrap gap-3">
        <div>
          <h3 class="font-serif-classic flex items-center gap-2 text-[1.1rem] font-bold text-[var(--text-primary)]">
            <Activity :size="17" class="text-[var(--accent-primary)]" /> Library Analytics
          </h3>
          <p class="text-[0.78rem] text-[var(--text-muted)]">Official activity reports for {{ currentPeriodName }}</p>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <!-- All / Today / Custom Toggle -->
          <div class="flex items-center bg-[var(--bg-secondary)] rounded-[var(--radius-md)] p-0.5 border border-[var(--border-color)] mr-1">
            <button @click="dateMode = 'all'" :class="dateMode === 'all' ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'" class="px-3.5 py-1 rounded-[var(--radius-sm)] text-[0.78rem] font-medium transition-colors min-w-[60px] cursor-pointer">All Time</button>
            <button @click="dateMode = 'today'" :class="dateMode === 'today' ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'" class="px-3.5 py-1 rounded-[var(--radius-sm)] text-[0.78rem] font-medium transition-colors min-w-[60px] cursor-pointer">Today</button>
            <button @click="dateMode = 'custom'" :class="dateMode === 'custom' ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'" class="px-3.5 py-1 rounded-[var(--radius-sm)] text-[0.78rem] font-medium transition-colors min-w-[60px] cursor-pointer">Custom</button>
          </div>

          <!-- Year Dropdown -->
          <div class="relative bg-[var(--bg-input)] rounded-[var(--radius-md)] border border-[var(--border-color)] flex items-center h-[32px]" :class="dateMode !== 'custom' ? 'opacity-40 pointer-events-none' : ''">
            <div class="pl-2.5 pr-1 text-[var(--text-muted)] flex items-center justify-center">
              <Calendar :size="13" />
            </div>
            <select v-model="selectedYear" class="appearance-none bg-transparent py-1 pr-7 pl-1 text-[0.78rem] font-medium text-[var(--text-primary)] cursor-pointer outline-none h-full border-none" :disabled="dateMode !== 'custom'">
              <option value="all">Select Year</option>
              <option v-for="year in availableYears" :key="year" :value="year">{{ year }}</option>
            </select>
            <div class="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]">
              <ChevronDown :size="13" />
            </div>
          </div>

          <!-- Month Dropdown -->
          <div class="relative bg-[var(--bg-input)] rounded-[var(--radius-md)] border border-[var(--border-color)] flex items-center h-[32px]" :class="(dateMode !== 'custom' || selectedYear === 'all') ? 'opacity-40 pointer-events-none' : ''">
            <select v-model="selectedMonth" class="appearance-none bg-transparent py-1 pl-3 pr-7 text-[0.78rem] font-medium text-[var(--text-primary)] cursor-pointer outline-none h-full min-w-[100px] border-none" :disabled="dateMode !== 'custom' || selectedYear === 'all'">
              <option value="all">All Months</option>
              <option v-for="month in availableMonths" :key="month.value" :value="month.value">{{ month.label }}</option>
            </select>
            <div class="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]">
              <ChevronDown :size="13" />
            </div>
          </div>
        </div>
      </div>

      <div v-if="reportLoading" class="flex items-center justify-center gap-3 p-12 text-[var(--text-muted)]">
        <Loader2 :size="24" class="animate-spin" /> Generating {{ currentPeriodName }} Analytics Report...
      </div>

      <div v-else-if="reportData" class="mt-6">
        <!-- Report content begins below -->

        <div class="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
          <!-- Left Column: Top Student Borrowers -->
          <div class="flex flex-col gap-6">
            <!-- 2. Top Active Student Borrowers -->
            <div class="bg-[rgba(125,125,125,0.03)] p-5 rounded-[var(--radius-md)] border border-[var(--border-color)]">
              <h4 class="text-[0.95rem] font-bold mb-4 text-[var(--text-primary)]">🏆 Top Active Student Borrowers ({{ reportData.period_name }})</h4>
              <div v-if="!reportData.top_readers || reportData.top_readers.length === 0" class="bg-[rgba(125,125,125,0.05)] p-8 rounded-[var(--radius-md)] text-center">
                <p class="text-[var(--text-muted)]">No borrowing activity recorded for {{ reportData.period_name }}.</p>
              </div>
              <div v-else class="flex flex-col gap-[0.65rem] mt-4">
                <div v-for="(r, idx) in reportData.top_readers" :key="r.id" class="flex items-center gap-3 px-[0.85rem] py-[0.65rem] bg-[rgba(125,125,125,0.05)] rounded-[var(--radius-sm)] border border-[var(--border-color)]">
                  <span class="font-extrabold text-[var(--accent-primary)] min-w-[24px]">#{{ idx + 1 }}</span>
                  <div class="w-[38px] h-[38px] rounded-full bg-[var(--accent-gradient)] text-white flex items-center justify-center font-bold text-[0.95rem] overflow-hidden shrink-0">
                    <img v-if="r.profile_photo" :src="r.profile_photo" class="w-full h-full object-cover" />
                    <span v-else>{{ (r.name || 'S').charAt(0).toUpperCase() }}</span>
                  </div>
                  <div class="flex-1">
                    <div class="text-[0.88rem] font-bold">{{ r.name_khmer || r.name }}</div>
                    <div class="text-[0.75rem] text-[var(--text-muted)] font-mono">{{ r.student_id || r.email }}</div>
                  </div>
                  <div class="bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] px-[0.65rem] py-[0.25rem] rounded-full text-[0.78rem] font-bold">
                    📖 <strong>{{ r.read_sessions }}</strong> Activity
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Top Popular Books -->
          <div>
            <div class="bg-[rgba(125,125,125,0.03)] p-5 rounded-[var(--radius-md)] border border-[var(--border-color)] h-full">
              <h4 class="text-[0.95rem] font-bold mb-4 text-[var(--text-primary)]">🔥 Top Popular Books ({{ reportData.period_name }})</h4>
              <div v-if="!reportData.top_books || reportData.top_books.length === 0" class="bg-[rgba(125,125,125,0.05)] p-8 rounded-[var(--radius-md)] text-center">
                <p class="text-[var(--text-muted)]">No book borrowing activity recorded for {{ reportData.period_name }}.</p>
              </div>
              <div v-else class="flex flex-col gap-[0.65rem] mt-4">
                <div v-for="(b, idx) in reportData.top_books" :key="b.id" class="flex items-center gap-3 px-[0.85rem] py-[0.65rem] bg-[rgba(125,125,125,0.05)] rounded-[var(--radius-sm)] border border-[var(--border-color)]">
                  <span class="font-extrabold text-[var(--accent-primary)] min-w-[24px]">#{{ idx + 1 }}</span>
                  <img :src="b.cover_url || fallbackCover" class="w-[32px] h-[44px] object-cover rounded" />
                  <div class="flex-1">
                    <div class="text-[0.88rem] font-bold">{{ b.title }}</div>
                    <div class="text-[0.75rem] text-[var(--text-muted)]">{{ b.category_name || 'General' }}</div>
                  </div>
                  <div class="bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] px-[0.65rem] py-[0.25rem] rounded-full text-[0.78rem] font-bold">
                    👁️ <strong>{{ b.period_reads }}</strong> Activity
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { Loader2, Calendar, ChevronDown, Activity, BookCopy, ArrowDownToLine, Users } from 'lucide-vue-next';
import { useAuthStore } from '../stores/auth';
import { useBorrowingsStore } from '../stores/borrowings';

const props = defineProps({
  stats: Object
});

const authStore = useAuthStore();
const borrowingsStore = useBorrowingsStore();
const fallbackCover = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';

const dateMode = ref('today');
const selectedYear = ref('all');
const selectedMonth = ref('all');

const reportLoading = ref(false);
const reportData = ref(null);

const availableYears = computed(() => {
  const years = new Set();
  borrowingsStore.adminBorrowings.forEach(b => {
    if (b.borrow_date) {
      years.add(b.borrow_date.substring(0, 4));
    }
  });
  const sortedYears = Array.from(years).sort((a, b) => b - a);
  // Ensure we always have at least the current year if data is totally empty
  if (sortedYears.length === 0) {
    sortedYears.push(new Date().getFullYear().toString());
  }
  return sortedYears;
});

const allMonthsMap = {
  '01': 'January', '02': 'February', '03': 'March', '04': 'April',
  '05': 'May', '06': 'June', '07': 'July', '08': 'August',
  '09': 'September', '10': 'October', '11': 'November', '12': 'December'
};

const availableMonths = computed(() => {
  if (selectedYear.value === 'all') return [];
  
  const monthsSet = new Set();
  borrowingsStore.adminBorrowings.forEach(b => {
    if (b.borrow_date && b.borrow_date.substring(0, 4) === selectedYear.value) {
      monthsSet.add(b.borrow_date.substring(5, 7));
    }
  });
  
  return Array.from(monthsSet).sort().map(m => ({
    value: String(parseInt(m, 10) - 1), // Our old logic expects 0-11 for value
    label: allMonthsMap[m]
  }));
});

const currentPeriodName = computed(() => {
  if (dateMode.value === 'today') return 'Today';
  if (dateMode.value === 'all') return 'All Time';
  if (selectedYear.value !== 'all') {
    if (selectedMonth.value !== 'all') {
      // Find the month label manually instead of looking in an array
      const mStr = String(parseInt(selectedMonth.value, 10) + 1).padStart(2, '0');
      const m = allMonthsMap[mStr] || 'Unknown Month';
      return `${m} ${selectedYear.value}`;
    }
    return `Year ${selectedYear.value}`;
  }
  return 'Custom Period';
});

async function fetchReport() {
  reportLoading.value = true;
  try {
    let url = `${import.meta.env.VITE_API_URL || ''}/api/admin/reading-reports?period=${dateMode.value}`;
    if (dateMode.value === 'custom') {
      url += `&year=${selectedYear.value}&month=${selectedMonth.value}`;
    }
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${authStore.token}` }
    });
    if (res.ok) {
      reportData.value = await res.json();
    }
  } catch (err) {
    console.error('Failed to fetch reading report:', err);
  } finally {
    reportLoading.value = false;
  }
}

watch([dateMode, selectedYear, selectedMonth], () => {
  if (dateMode.value !== 'custom') {
    selectedYear.value = 'all';
    selectedMonth.value = 'all';
  } else if (selectedYear.value === 'all') {
    selectedMonth.value = 'all';
  }
  fetchReport();
});

onMounted(() => {
  borrowingsStore.fetchAdminBorrowings();
  fetchReport();
});

const monthlyData = computed(() => {
  if (props.stats?.monthly_trends && props.stats.monthly_trends.length === 12) {
    return props.stats.monthly_trends;
  }
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(m => ({ month: m, borrowed: 0, returned: 0 }));
});

const maxVal = computed(() => {
  let max = 1;
  monthlyData.value.forEach(m => {
    if (m.borrowed > max) max = m.borrowed;
    if (m.returned > max) max = m.returned;
  });
  return max;
});

const returnedCount = computed(() => {
  if (props.stats?.returned_count !== undefined) {
    return props.stats.returned_count;
  }
  if (!props.stats?.recent_activity) return 0;
  return props.stats.recent_activity.filter(a => a.status === 'returned').length || 0;
});

const totalCount = computed(() => {
  const s = props.stats;
  if (!s) return 0;
  if (s.total_borrowings_count !== undefined) return s.total_borrowings_count;
  return (s.active_borrowings || 0) + (s.pending_requests || 0) + returnedCount.value + (s.overdue_count || 0);
});

const statusPercent = computed(() => {
  const tot = totalCount.value || 1;
  const s = props.stats || {};
  return {
    approved: Math.round(((s.active_borrowings || 0) / tot) * 100),
    pending: Math.round(((s.pending_requests || 0) / tot) * 100),
    returned: Math.round((returnedCount.value / tot) * 100),
    overdue: Math.round(((s.overdue_count || 0) / tot) * 100)
  };
});
</script>

<style scoped>
@keyframes pulse-ring {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0);
  }
}
</style>
