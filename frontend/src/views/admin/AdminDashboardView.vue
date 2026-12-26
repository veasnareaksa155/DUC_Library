<template>
    <main class="flex-1 min-w-0 py-7 px-8 pb-16 max-[900px]:px-4">
      <header class="flex justify-between items-end mb-7 pb-5 border-b border-[var(--border-color)] flex-wrap gap-4">
        <div>
          <span class="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-[var(--accent-gold)] uppercase tracking-[0.12em] mb-1"><ShieldCheck :size="13" /> {{ localeStore.t('adminPortal') }}</span>
          <h1 class="font-serif-classic text-[1.9rem] font-bold text-[var(--text-primary)] tracking-tight leading-tight">{{ localeStore.t('overviewTitle') }}</h1>
          <p class="text-[0.9rem] text-[var(--text-secondary)] mt-0.5">{{ localeStore.t('overviewSubtitle') }}</p>
        </div>
        <div class="header-actions">
          <router-link to="/admin/books" class="classic-btn-primary px-4 py-2 text-[0.84rem] flex items-center gap-1.5 no-underline">
            <Plus :size="15" /> {{ localeStore.t('addNewBook') }}
          </router-link>
        </div>
      </header>

      <!-- Clean Skeleton Loader -->
      <div v-if="borrowingsStore.loading && !borrowingsStore.dashboardStats" class="animate-pulse">
        <section class="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 mb-7">
          <div v-for="i in 6" :key="'kpi-skel-'+i" class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)]">
            <div class="h-3 bg-[var(--bg-secondary)] rounded w-1/2 mb-3"></div>
            <div class="h-8 bg-[var(--bg-secondary)] rounded w-1/3"></div>
          </div>
        </section>

        <div class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] p-6 h-[280px] mb-7 flex flex-col gap-4">
          <div class="h-5 bg-[var(--bg-secondary)] rounded w-1/4"></div>
          <div class="flex-1 border-b border-[var(--border-color)] flex items-end gap-2 pb-4">
            <div v-for="i in 12" :key="'bar-'+i" class="flex-1 bg-[var(--bg-secondary)] rounded-t-[var(--radius-sm)]" :style="{ height: `${Math.random() * 60 + 20}%` }"></div>
          </div>
        </div>
      </div>

      <template v-else-if="stats">
        <!-- Classic Metrics KPI Grid -->
        <section class="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4 mb-8">
          <!-- Physical Books -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('physicalBooks') || 'Physical Books' }}</span>
              <BookOpen :size="16" class="text-[var(--accent-primary)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ stats.total_physical_books }}</span>
          </div>

          <!-- Digital Books -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('digitalBooks') || 'Digital Books' }}</span>
              <Tablet :size="16" class="text-[var(--accent-gold)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ stats.total_digital_books }}</span>
          </div>

          <!-- Registered Members -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('registeredMembers') }}</span>
              <Users :size="16" class="text-[var(--info)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ stats.total_users }}</span>
          </div>

          <!-- Currently Borrowed -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('currentlyBorrowed') }}</span>
              <BookmarkCheck :size="16" class="text-[var(--success)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ stats.active_borrowings }}</span>
          </div>

          <!-- Pending Requests -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('pendingRequests') }}</span>
              <Clock :size="16" class="text-[var(--warning)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ stats.pending_requests }}</span>
          </div>

          <!-- Overdue Books -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('overdueBooks') }}</span>
              <AlertTriangle :size="16" class="text-[var(--danger)]" />
            </div>
            <span class="font-serif-classic text-[2rem] font-bold text-[var(--danger)] tracking-tight leading-none tabular-nums">{{ stats.overdue_count }}</span>
          </div>

          <!-- Active Readers Online -->
          <div class="p-5 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)]">
            <div class="flex items-center justify-between mb-3">
              <span class="text-[0.7rem] font-semibold text-[var(--text-muted)] uppercase tracking-[0.09em]">{{ localeStore.t('activeReaders') }}</span>
              <Eye :size="16" class="text-[var(--success)]" />
            </div>
            <div class="flex items-center gap-2.5">
              <span class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight leading-none tabular-nums">{{ liveReadersCount }}</span>
              <span class="w-2 h-2 rounded-full bg-[var(--success)]"></span>
            </div>
          </div>
        </section>

        <!-- Visual Analytics Charts -->
        <AdminCharts :stats="stats" />

        <!-- Recent Activity Feed -->
        <section class="p-6 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)] mt-7">
          <div class="flex justify-between items-center mb-5 pb-3.5 border-b border-[var(--border-color)] flex-wrap gap-3">
            <h3 class="font-serif-classic text-[1.2rem] font-bold text-[var(--text-primary)] tracking-tight">
              {{ localeStore.t('recentRequests') || 'Recent Activity Feed' }}
            </h3>
            <router-link to="/admin/borrowings" class="text-[0.82rem] text-[var(--accent-primary)] hover:underline font-semibold flex items-center gap-1 no-underline">
              {{ localeStore.t('viewAllRequests') }} <ArrowRight :size="14" />
            </router-link>
          </div>

          <div class="overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border-color)]">
            <table class="w-full border-collapse text-left">
              <thead>
                <tr class="bg-[var(--bg-secondary)]">
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)]">{{ localeStore.t('member') }}</th>
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)]">{{ localeStore.t('bookTitle') }}</th>
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)]">{{ localeStore.t('requestedDate') }}</th>
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)]">{{ localeStore.t('dueDate') }}</th>
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)]">{{ localeStore.t('status') }}</th>
                  <th class="px-4 py-3 text-[var(--text-muted)] font-semibold uppercase text-[0.68rem] tracking-[0.09em] border-b border-[var(--border-color)] text-right">{{ localeStore.t('action') }}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-color)]">
                <tr v-for="item in stats.recent_activity" :key="item.id" class="hover:bg-[var(--bg-card-hover)] transition-colors">
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                      <div class="w-8 h-8 rounded-[var(--radius-sm)] bg-[var(--bg-secondary)] text-[var(--accent-primary)] flex items-center justify-center font-semibold text-[0.82rem] shrink-0 border border-[var(--border-color)] overflow-hidden">
                        <img v-if="item.profile_photo" :src="item.profile_photo" class="w-full h-full object-cover" />
                        <template v-else>{{ (item.user_name || 'G').charAt(0).toUpperCase() }}</template>
                      </div>
                      <div class="flex flex-col">
                        <span class="font-medium text-[var(--text-primary)] text-[0.88rem]">{{ item.user_name }}</span>
                        <span class="text-[0.74rem] text-[var(--text-muted)]">{{ item.user_email }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="px-5 py-4">
                    <div class="text-[0.95rem] font-bold text-[var(--text-primary)] max-w-[280px] truncate" :title="item.book_title">
                      {{ item.book_title }}
                    </div>
                  </td>
                  <td class="px-5 py-4 text-[0.85rem] text-[var(--text-secondary)] font-semibold">{{ formatDate(item.borrow_date) }}</td>
                  <td class="px-5 py-4 text-[0.85rem] text-[var(--text-secondary)] font-semibold">{{ formatDate(item.due_date) }}</td>
                  <td class="px-5 py-4">
                    <span :class="getStatusClass(item.status)" class="inline-flex items-center justify-center px-3 py-1.5 rounded-md text-[0.7rem] font-extrabold uppercase tracking-widest border">
                      {{ localeStore.t(item.status) || item.status }}
                    </span>
                  </td>
                  <td class="px-5 py-4 text-right">
                    <router-link to="/admin/borrowings" class="inline-flex items-center justify-center font-bold rounded-lg transition-all duration-200 ease-out active:scale-95 px-4 py-2 text-[0.8rem] bg-white dark:bg-[var(--bg-card)] text-[var(--accent-primary)] dark:text-[var(--accent-primary)] border border-[var(--border-color)] hover:bg-[var(--bg-secondary)] dark:hover:bg-[var(--accent-primary)]/10 hover:border-[var(--border-color)] dark:hover:border-[var(--border-color)] hover:-translate-y-px shadow-sm">
                      {{ localeStore.t('manage') }}
                    </router-link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </template>
    </main>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useBorrowingsStore } from '../../stores/borrowings';
import { useAuthStore } from '../../stores/auth';
import { useLocaleStore } from '../../stores/locale';
import AdminCharts from '../../components/AdminCharts.vue';
import { ShieldCheck, Plus, BookOpen, Users, BookmarkCheck, Clock, AlertTriangle, Loader2, Eye, Activity, ArrowRight, Tablet } from 'lucide-vue-next';

const borrowingsStore = useBorrowingsStore();
const authStore = useAuthStore();
const localeStore = useLocaleStore();

const stats = computed(() => borrowingsStore.dashboardStats);
const liveReadersCount = ref(0);
let liveTimer = null;

async function fetchLiveReaders() {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/admin/digital-reads/live`, {
      headers: { Authorization: `Bearer ${authStore.token}` }
    });
    if (res.ok) {
      const data = await res.json();
      liveReadersCount.value = data.length;
    }
  } catch (err) {
    console.error(err);
  }
}

onMounted(() => {
  borrowingsStore.fetchAdminDashboardStats();
  fetchLiveReaders();
  liveTimer = setInterval(fetchLiveReaders, 25000);
});

onUnmounted(() => {
  if (liveTimer) clearInterval(liveTimer);
});

function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getStatusClass(status) {
  const s = (status || '').toLowerCase();
  switch (s) {
    case 'returned': return 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20';
    case 'rejected': return 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20';
    case 'approved': return 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20';
    case 'pending': return 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20';
    case 'overdue': return 'bg-red-50 text-red-600 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20';
    default: return 'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400 dark:border-gray-500/20';
  }
}
</script>


