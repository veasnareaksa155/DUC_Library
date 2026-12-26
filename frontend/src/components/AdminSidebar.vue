<template>
  <aside class="w-[248px] h-screen sticky top-0 self-start flex flex-col px-4 py-5 z-40 shrink-0 box-border max-[900px]:hidden print:hidden bg-[var(--bg-card)] border-r border-[var(--border-color)] transition-colors duration-200">
    <!-- Brand Header -->
    <div class="pb-5 mb-5 px-2 border-b border-[var(--border-color)]">
      <router-link to="/admin" class="flex items-center gap-3">
        <img src="/duc-logo.png" alt="DUC Logo" class="w-9 h-9 object-contain shrink-0" />
        <div class="flex flex-col leading-tight">
          <span class="font-serif-classic text-[1.12rem] font-bold text-[var(--text-primary)] tracking-tight">DUC Library</span>
          <span class="text-[0.64rem] text-[var(--accent-gold)] font-semibold uppercase tracking-[0.14em] mt-0.5">{{ localeStore.t('adminPortal') }}</span>
        </div>
      </router-link>
    </div>

    <!-- Navigation Menu -->
    <nav class="flex flex-col gap-0.5 mb-4 flex-1 overflow-y-auto min-h-0 pr-1">
      <div class="px-2.5 mb-2">
        <span class="text-[0.65rem] font-semibold text-[var(--text-muted)] tracking-[0.12em] uppercase">{{ localeStore.t('mainMenu') }}</span>
      </div>

      <router-link to="/admin" class="admin-nav-link" exact-active-class="active">
        <LayoutDashboard :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('dashboard') }}</span>
      </router-link>

      <router-link to="/admin/books" class="admin-nav-link" active-class="active">
        <BookPlus :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('books') }}</span>
      </router-link>

      <router-link to="/admin/categories" class="admin-nav-link" active-class="active">
        <Tags :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('categories', 'Categories') }}</span>
      </router-link>

      <router-link to="/admin/borrowings" class="admin-nav-link" active-class="active">
        <ClipboardList :size="16" :stroke-width="1.8" class="shrink-0" />
        <span class="flex-1">{{ localeStore.t('requests') }}</span>
        <span v-if="pendingCount > 0" class="bg-[var(--danger-bg)] text-[var(--danger)] border border-[var(--danger)]/20 text-[0.68rem] font-semibold px-1.5 py-0.5 rounded-[var(--radius-sm)] tabular-nums">{{ pendingCount }}</span>
      </router-link>

      <router-link to="/admin/checkins" class="admin-nav-link" active-class="active">
        <MapPin :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('checkins', 'Check-Ins') }}</span>
      </router-link>

      <router-link to="/admin/digital-reads" class="admin-nav-link" active-class="active">
        <BookOpen :size="16" :stroke-width="1.8" class="shrink-0" />
        <span class="flex-1">{{ localeStore.t('digitalReads', 'Digital Reads') }}</span>
        <span v-if="activeReadersCount > 0" class="bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/20 text-[0.68rem] font-semibold px-1.5 py-0.5 rounded-[var(--radius-sm)] tabular-nums">{{ activeReadersCount }}</span>
      </router-link>

      <router-link to="/admin/wishlists" class="admin-nav-link" active-class="active">
        <Heart :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('wishlists', 'Wishlist Trends') }}</span>
      </router-link>

      <router-link to="/admin/users" class="admin-nav-link" active-class="active">
        <Users :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('users') }}</span>
      </router-link>

      <router-link to="/admin/settings" class="admin-nav-link" active-class="active">
        <Settings :size="16" :stroke-width="1.8" class="shrink-0" />
        <span>{{ localeStore.t('settings', 'System Settings') }}</span>
      </router-link>
    </nav>

    <!-- Sidebar Footer Controls -->
    <div class="pt-4 mt-auto border-t border-[var(--border-color)] flex flex-col gap-3">
      <div class="flex gap-2">
        <!-- Language Switcher -->
        <button @click="toggleLanguage" class="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-[var(--radius-md)] bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] text-[0.78rem] font-medium transition-colors hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]" :title="localeStore.t('toggleLanguage')">
          <Globe :size="14" />
          <span>{{ localeStore.currentLang === 'en' ? 'EN' : 'ខ្មែរ' }}</span>
        </button>

        <!-- Theme Toggle -->
        <button @click="toggleTheme" class="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-[var(--radius-md)] bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] text-[0.78rem] font-medium transition-colors hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]" :title="localeStore.t('toggleTheme')">
          <Sun v-if="isDark" :size="14" />
          <Moon v-else :size="14" />
          <span>{{ isDark ? 'Light' : 'Dark' }}</span>
        </button>
      </div>

      <!-- Admin User Pill -->
      <div class="flex items-center gap-2.5 p-2 bg-[var(--bg-primary)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] rounded-[var(--radius-md)] cursor-pointer transition-colors" @click="router.push('/admin/profile')" :title="localeStore.t('viewFullProfile')">
        <div class="w-8 h-8 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] text-white dark:text-[#12151A] flex items-center justify-center font-semibold text-[0.85rem] overflow-hidden shrink-0">
          <img v-if="authStore.user?.profile_photo" :src="authStore.user.profile_photo" class="w-full h-full object-cover" alt="Admin Photo" />
          <span v-else>{{ (authStore.user?.name_latin || authStore.user?.name || 'A').charAt(0).toUpperCase() }}</span>
        </div>
        <div class="flex flex-col leading-tight flex-1 overflow-hidden">
          <span class="text-[0.82rem] font-semibold text-[var(--text-primary)] whitespace-nowrap overflow-hidden text-ellipsis">{{ authStore.user?.name || 'Admin' }}</span>
          <span class="text-[0.65rem] text-[var(--text-muted)] font-medium tracking-wider uppercase mt-0.5">{{ authStore.user?.role || 'Admin' }}</span>
        </div>
        <button @click.stop="handleLogout" class="bg-transparent border-none text-[var(--text-muted)] p-1.5 rounded-[var(--radius-sm)] transition-colors hover:text-[var(--danger)] hover:bg-[var(--danger-bg)]" :title="localeStore.t('logOut')">
          <LogOut :size="15" />
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useLocaleStore } from '../stores/locale';
import { useBorrowingsStore } from '../stores/borrowings';
import { useConfirmStore } from '../stores/confirm';
import { useRouter } from 'vue-router';
import { 
  LayoutDashboard, BookPlus, ClipboardList, Tags, Users, LogOut, MapPin, Globe, Moon, Sun, BookOpen, Heart, Settings 
} from 'lucide-vue-next';

const authStore = useAuthStore();
const localeStore = useLocaleStore();
const borrowingsStore = useBorrowingsStore();
const router = useRouter();

const isDark = ref(true);

const pendingCount = computed(() => {
  if (borrowingsStore.adminBorrowings?.length > 0) {
    return borrowingsStore.adminBorrowings.filter(b => b.status === 'pending').length;
  }
  return borrowingsStore.dashboardStats?.pending_requests || 0;
});

const activeReadersCount = computed(() => {
  return borrowingsStore.dashboardStats?.active_readers_count || 0;
});

onMounted(() => {
  const savedTheme = localStorage.getItem('duc_theme') || 'dark';
  isDark.value = savedTheme === 'dark';
  applyTheme(savedTheme);
  
  if (authStore.isAdmin) {
    borrowingsStore.fetchAdminDashboardStats();
  }
});

function toggleLanguage() {
  const nextLang = localeStore.currentLang === 'en' ? 'km' : 'en';
  localeStore.setLanguage(nextLang);
}

function toggleTheme() {
  isDark.value = !isDark.value;
  const newTheme = isDark.value ? 'dark' : 'light';
  localStorage.setItem('duc_theme', newTheme);
  applyTheme(newTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

async function handleLogout() {
  const confirmStore = useConfirmStore();
  const confirmed = await confirmStore.showConfirm({
    title: 'Log Out',
    message: 'Are you sure you want to log out of the admin portal?',
    confirmText: 'Log Out',
    type: 'danger'
  });

  if (confirmed) {
    authStore.logout();
    router.push('/login');
  }
}
</script>

<style scoped>
.admin-nav-link {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0.7rem;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 0.86rem;
  font-weight: 500;
  transition: background-color 0.15s ease, color 0.15s ease;
  position: relative;
  text-decoration: none;
}

.admin-nav-link:hover {
  color: var(--text-primary);
  background-color: var(--bg-card-hover);
}

.admin-nav-link.active {
  color: var(--nav-active-text);
  background-color: var(--nav-active-bg);
  font-weight: 600;
}

.admin-nav-link.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 20%;
  bottom: 20%;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background-color: var(--accent-primary);
}
</style>
