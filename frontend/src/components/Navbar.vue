<template>
  <header class="sticky top-0 z-50 bg-[var(--bg-card)]/95 backdrop-blur-sm border-b border-[var(--border-color)] transition-colors duration-200 hidden md:block">
    <div class="max-w-[1280px] mx-auto px-4 lg:px-6 h-16 flex items-center justify-between w-full">
      
      <!-- Left Section: Logo + Navigation -->
      <div class="flex items-center gap-8 lg:gap-12 h-full">
        <router-link to="/" class="flex items-center gap-2.5 lg:gap-3 no-underline shrink-0" @click="goHome">
          <img src="/duc-logo.png" alt="DUC Logo" class="h-8 lg:h-9 w-auto object-contain" />
          <div class="flex flex-col leading-none">
            <span class="font-serif-classic text-[1.08rem] lg:text-[1.15rem] font-bold text-[var(--text-primary)] tracking-tight whitespace-nowrap">DUC Library</span>
            <span class="hidden lg:block text-[0.6rem] uppercase tracking-[0.14em] text-[var(--accent-gold)] font-semibold mt-0.5">Digital Archive</span>
          </div>
        </router-link>

        <nav class="flex items-center gap-1 lg:gap-2 h-full">
          <button 
            @click="goHome" 
            class="relative h-full flex items-center gap-2 px-3 text-[0.86rem] transition-colors duration-150 border-none bg-transparent font-inherit cursor-pointer whitespace-nowrap" 
            :class="route.path === '/' && booksStore.selectedCategory !== 'wishlist' ? 'text-[var(--accent-primary)] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2px] after:bg-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'"
          >
            <Home :size="15" :stroke-width="1.8" />
            <span class="hidden lg:inline">{{ localeStore.t('home') || 'Home' }}</span>
          </button>

          <button 
            @click="goCatalog" 
            class="relative h-full flex items-center gap-2 px-3 text-[0.86rem] transition-colors duration-150 border-none bg-transparent font-inherit cursor-pointer whitespace-nowrap" 
            :class="route.path === '/catalog' && booksStore.selectedCategory !== 'wishlist' ? 'text-[var(--accent-primary)] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2px] after:bg-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'"
          >
            <Tags :size="15" :stroke-width="1.8" />
            <span class="hidden lg:inline">{{ localeStore.t('catalog') }}</span>
          </button>

          <router-link v-if="authStore.isAuthenticated && authStore.user?.role !== 'admin'" to="/my-borrowings" class="relative h-full flex items-center gap-2 px-3 text-[0.86rem] transition-colors duration-150 no-underline whitespace-nowrap" :class="route.path === '/my-borrowings' ? 'text-[var(--accent-primary)] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2px] after:bg-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'" @click="booksStore.selectedCategory = 'all'">
            <Bookmark :size="15" :stroke-width="1.8" />
            <span class="hidden lg:inline">{{ localeStore.t('myBorrowings') }}</span>
          </router-link>

          <router-link v-if="authStore.isAuthenticated && authStore.user?.role !== 'admin'" to="/wishlist" class="relative h-full flex items-center gap-2 px-3 text-[0.86rem] transition-colors duration-150 no-underline whitespace-nowrap" :class="route.path === '/wishlist' ? 'text-[var(--accent-primary)] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2px] after:bg-[var(--accent-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium'">
            <Library :size="15" :stroke-width="1.8" />
            <span class="hidden lg:inline">{{ localeStore.t('wishlist') || 'My Collection' }}</span>
          </router-link>

          <div v-if="authStore.user?.role === 'admin'" class="flex items-center gap-2 ml-2">
            <span class="w-px h-4 bg-[var(--border-color)] mx-1"></span>
            <router-link to="/admin" class="flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] text-[0.8rem] font-semibold text-[var(--accent-primary)] border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-card-hover)] transition-colors no-underline whitespace-nowrap">
              <LayoutDashboard :size="14" />
              <span class="hidden lg:inline">{{ localeStore.t('adminPortal') }}</span>
            </router-link>
          </div>
        </nav>
      </div>

      <!-- Right Section: Actions -->
      <div class="flex items-center gap-2 shrink-0 ml-4">
        <!-- Notifications -->
        <button 
          v-if="authStore.isAuthenticated"
          @click="notifStore.toggleDrawer()" 
          class="relative w-8 h-8 rounded-[var(--radius-md)] bg-transparent text-[var(--text-secondary)] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] border-none" 
          :title="localeStore.t('notifications')"
        >
          <Bell :size="16" :stroke-width="1.8" />
          <span v-if="notifStore.unreadCount > 0" class="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--danger)]"></span>
        </button>

        <!-- PWA Install -->
        <button 
          v-if="canInstallPwa" 
          @click="installPwaApp" 
          class="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[var(--radius-md)] bg-[var(--success-bg)] text-[var(--success)] text-[0.75rem] font-semibold border border-[var(--border-color)] cursor-pointer transition-opacity hover:opacity-85" 
          :title="localeStore.t('installAppTitle')"
        >
          <Download :size="13" />
          <span>{{ localeStore.t('install') }}</span>
        </button>

        <!-- User Profile -->
        <template v-if="authStore.isAuthenticated">
          <div class="h-4 w-px bg-[var(--border-color)] mx-1 hidden sm:block"></div>
          
          <div @click="router.push(authStore.user?.role === 'admin' ? '/admin/profile' : '/profile')" :title="localeStore.t('viewProfile')" class="flex items-center gap-2 py-1 pl-1 pr-3 bg-transparent border border-[var(--border-color)] rounded-[var(--radius-md)] cursor-pointer transition-colors hover:bg-[var(--bg-secondary)]">
            <div class="w-6 h-6 rounded-[var(--radius-sm)] bg-[var(--accent-primary)] text-white dark:text-[#12151A] flex items-center justify-center font-semibold text-[0.72rem] overflow-hidden shrink-0">
              <img v-if="authStore.user?.profile_photo" :src="authStore.user.profile_photo" class="w-full h-full object-cover" />
              <span v-else>{{ authStore.user?.name?.charAt(0).toUpperCase() }}</span>
            </div>
            <span class="hidden sm:block text-[0.8rem] font-medium text-[var(--text-primary)] truncate max-w-[110px]">{{ authStore.user?.name }}</span>
          </div>

          <!-- Settings -->
          <button 
            @click="isSettingsOpen = true" 
            class="w-8 h-8 rounded-[var(--radius-md)] bg-transparent text-[var(--text-secondary)] flex items-center justify-center cursor-pointer transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] border-none" 
            :title="localeStore.t('accountSettings')"
          >
            <Settings :size="16" :stroke-width="1.8" />
          </button>
        </template>

        <template v-else>
          <router-link to="/login" class="classic-btn-primary px-4 py-1.5 text-[0.82rem] no-underline flex items-center justify-center">{{ localeStore.t('logIn') }}</router-link>
        </template>
      </div>
    </div>

    <!-- Notifications Drawer -->
    <NotificationsDrawer />
  </header>

    <!-- Check-In Modal -->
    <div v-if="checkinStore.isCheckinModalOpen" class="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6" @click.self="checkinStore.closeModal()">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"></div>
      
      <div class="relative w-full max-w-[400px] bg-[var(--bg-card)] rounded-[var(--radius-xl)] shadow-[var(--shadow-panel)] border border-[var(--border-color)] overflow-hidden text-center p-7 max-sm:p-5 animate-fade-in">
        <!-- Close Button -->
        <button @click="checkinStore.closeModal()" class="absolute z-50 top-4 right-4 w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-transparent hover:bg-[var(--bg-secondary)] rounded-[var(--radius-md)] transition-colors cursor-pointer">
          <X :size="16" />
        </button>
        
        <!-- Icon Container -->
        <div class="flex justify-center mb-5">
          <div class="w-14 h-14 rounded-full flex items-center justify-center border" 
               :class="checkinStatus === 'success' || checkinStore.hasCheckedInToday ? 'bg-[var(--success-bg)] border-[var(--success)]/30 text-[var(--success)]' : (checkinStatus === 'error' ? 'bg-[var(--danger-bg)] border-[var(--danger)]/30 text-[var(--danger)]' : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--accent-primary)]')">
            <Loader2 v-if="checkinStore.isCheckingIn" class="animate-spin" :size="24" />
            <MapPin v-else-if="!checkinStore.hasCheckedInToday && checkinStatus !== 'error' && checkinStatus !== 'success'" :size="24" />
            <CheckCircle v-else-if="checkinStatus === 'success' || checkinStore.hasCheckedInToday" :size="24" />
            <AlertTriangle v-else-if="checkinStatus === 'error'" :size="24" />
          </div>
        </div>

        <!-- Typography -->
        <h2 class="font-serif-classic text-[1.4rem] font-bold text-[var(--text-primary)] tracking-tight mb-2">
          {{ checkinStore.hasCheckedInToday ? localeStore.t('checkedInSuccess') : (checkinStore.isCheckingIn ? localeStore.t('verifyingLocation') : localeStore.t('libraryCheckIn')) }}
        </h2>
        
        <p v-if="checkinStatus === 'error'" class="text-[0.88rem] text-[var(--danger)] font-medium mb-6 leading-relaxed px-3 bg-[var(--danger-bg)] border border-[var(--danger)]/20 py-2.5 rounded-[var(--radius-md)]">{{ checkinErrorMsg }}</p>
        <p v-else-if="checkinStore.hasCheckedInToday" class="text-[0.88rem] text-[var(--text-secondary)] mb-6 leading-relaxed">
          {{ localeStore.t('checkinSuccessMsg') }}
        </p>
        <p v-else class="text-[0.88rem] text-[var(--text-secondary)] mb-6 leading-relaxed">
          {{ localeStore.t('checkinDesc') }}
        </p>

        <!-- Actions -->
        <button v-if="!checkinStore.hasCheckedInToday && checkinStatus !== 'error'" @click="performCheckin" class="classic-btn-primary w-full py-2.5 text-[0.9rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="checkinStore.isCheckingIn">
          <MapPin :size="16" /> 
          {{ checkinStore.isCheckingIn ? localeStore.t('locating') : localeStore.t('shareLocation') }}
        </button>
        <button v-else-if="checkinStatus === 'error'" @click="performCheckin" class="classic-btn-primary w-full py-2.5 text-[0.9rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="checkinStore.isCheckingIn">
          <RefreshCw :size="16" :class="{ 'animate-spin': checkinStore.isCheckingIn }" /> 
          {{ checkinStore.isCheckingIn ? localeStore.t('trying') : localeStore.t('tryAgain') }}
        </button>
        <button v-else @click="checkinStore.closeModal()" class="classic-btn-secondary w-full py-2.5 text-[0.9rem] cursor-pointer">{{ localeStore.t('done') }}</button>
      </div>
    </div>
    
    <!-- Settings Modal -->
    <SettingsModal :isOpen="isSettingsOpen" @close="isSettingsOpen = false" />
</template>

<script setup>
import { computed, ref, onMounted, toRef } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useLocaleStore } from '../stores/locale';
import { useBooksStore } from '../stores/books';
import { useThemeStore } from '../stores/theme';
import { useNotificationsStore } from '../stores/notifications';
import { useConfirmStore } from '../stores/confirm';
import { useCheckinStore } from '../stores/checkin';
import { useModalScrollLock } from '../composables/useModalScrollLock';
import { useRoute, useRouter } from 'vue-router';
import NotificationsDrawer from './NotificationsDrawer.vue';
import SettingsModal from './SettingsModal.vue';
import { 
  Home, BookOpen, Library, BookmarkCheck, Heart, LayoutDashboard, 
  BookPlus, ClipboardList, Users, LogOut, Sun, Moon, Globe, Download, Bell,
  Compass, Bookmark, MapPin, X, Loader2, CheckCircle, AlertTriangle, RefreshCw, Tags, Settings
} from 'lucide-vue-next';

const authStore = useAuthStore();
const localeStore = useLocaleStore();
const booksStore = useBooksStore();
const themeStore = useThemeStore();
const notifStore = useNotificationsStore();
const checkinStore = useCheckinStore();
const route = useRoute();
const router = useRouter();

useModalScrollLock(toRef(checkinStore, 'isCheckinModalOpen'));

// Check-In State
const checkinStatus = ref('');
const checkinErrorMsg = ref('');

// Settings State
const isSettingsOpen = ref(false);

onMounted(() => {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt.value = e;
  });
  
  if (authStore.isAuthenticated && authStore.user?.role !== 'admin') {
    checkinStore.checkMyStatusToday();
  }
});

function openCheckinModal() {
  if (checkinStore.hasCheckedInToday) {
    checkinStatus.value = 'success';
  } else {
    checkinStatus.value = '';
    checkinErrorMsg.value = '';
  }
  checkinStore.openModal();
}

async function performCheckin() {
  checkinStatus.value = 'loading';
  checkinStore.isCheckingIn = true;

  const success = await checkinStore.verifyCheckin(null, null);
  
  if (success) {
    checkinStatus.value = 'success';
  } else {
    checkinStatus.value = 'error';
    checkinErrorMsg.value = checkinStore.error;
  }
}

function goHome() {
  booksStore.selectedCategory = 'all';
  if (route.path !== '/') {
    router.push('/');
  }
}

function goCatalog() {
  booksStore.selectedCategory = 'all';
  if (route.path !== '/catalog') {
    router.push('/catalog');
  }
}

function openWishlist() {
  booksStore.selectedCategory = 'wishlist';
  if (route.path !== '/catalog' && route.path !== '/') {
    router.push('/catalog');
  }
}

const deferredPrompt = ref(null);
const canInstallPwa = computed(() => !!deferredPrompt.value);

async function installPwaApp() {
  if (deferredPrompt.value) {
    deferredPrompt.value.prompt();
    const { outcome } = await deferredPrompt.value.userChoice;
    if (outcome === 'accepted') {
      deferredPrompt.value = null;
    }
  }
}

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
    message: 'Are you sure you want to log out of your account?',
    confirmText: 'Log Out',
    type: 'danger'
  });

  if (confirmed) {
    notifStore.closeDrawer();
    authStore.logout();
    router.push('/login');
  }
}
</script>


