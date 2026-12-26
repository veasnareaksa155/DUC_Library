<template>
  <Teleport to="body">
    <Transition name="drawer-fade">
      <div
        v-if="notifStore.isDrawerOpen"
        class="fixed inset-0 z-[99999] bg-black/20 sm:bg-transparent"
        @click.self="notifStore.closeDrawer"
      >
        <div
          class="notif-drawer-content fixed top-[64px] right-3 sm:right-6 lg:right-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))] w-[calc(100vw-1.5rem)] max-w-[380px] max-h-[min(500px,calc(100vh-84px))] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl flex flex-col shadow-[var(--shadow-panel)] overflow-hidden"
        >

          <!-- Popup Header -->
          <header class="px-4 py-3 flex items-center justify-between border-b border-[var(--border-color)] shrink-0">
            <div class="flex items-center gap-2 min-w-0">
              <Bell :size="16" class="text-[var(--accent-primary)] shrink-0" />
              <h3 class="font-serif-classic text-[1rem] font-bold text-[var(--text-primary)] m-0 tracking-tight truncate">{{ localeStore.t('notifications') }}</h3>
              <Transition name="scale-fade">
                <span v-if="notifStore.unreadCount > 0" class="flex items-center justify-center text-[0.68rem] font-semibold px-1.5 py-0.5 rounded-full bg-[var(--accent-primary)] text-white dark:text-[#12151A] tabular-nums shrink-0">
                  {{ notifStore.unreadCount }}
                </span>
              </Transition>
            </div>

            <button @click="notifStore.closeDrawer" class="bg-transparent border-none text-[var(--text-muted)] p-1 rounded-lg cursor-pointer flex items-center justify-center transition-colors hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] shrink-0" title="Close">
              <X :size="16" />
            </button>
          </header>

          <!-- Actions Sub-bar -->
          <div v-if="notifStore.notifications.length > 0" class="flex items-center justify-between px-4 py-2 bg-[var(--bg-secondary)]/60 border-b border-[var(--border-color)] shrink-0">
            <button 
              @click="handleMarkAllRead" 
              class="bg-transparent border-none inline-flex items-center gap-1.5 text-[0.75rem] font-semibold cursor-pointer px-2 py-1 rounded-md transition-colors text-[var(--accent-primary)] hover:bg-[var(--bg-card)] disabled:opacity-50"
              :disabled="isMarkingAllRead"
            >
              <Loader2 v-if="isMarkingAllRead" :size="12" class="animate-spin" />
              <CheckCheck v-else :size="12" /> 
              <span v-if="isMarkingAllRead">{{ localeStore.t('marking') }}</span>
              <span v-else>{{ localeStore.t('markAllRead') }}</span>
            </button>
            <button 
              @click="handleClearAll" 
              class="bg-transparent border-none inline-flex items-center gap-1.5 text-[0.75rem] font-medium cursor-pointer px-2 py-1 rounded-md transition-colors hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] text-[var(--text-muted)] disabled:opacity-50"
              :disabled="isClearingAll"
            >
              <Loader2 v-if="isClearingAll" :size="12" class="animate-spin" />
              <Trash2 v-else :size="12" /> 
              <span v-if="isClearingAll">{{ localeStore.t('clearing') }}</span>
              <span v-else>{{ localeStore.t('clearAll') }}</span>
            </button>
          </div>

          <!-- Scrollable Notifications List Body -->
          <div class="flex-1 min-h-0 overflow-y-auto p-3 custom-scrollbar">
            
            <!-- Push Notification Banner -->
            <div v-if="notifStore.pushPermission === 'default'" class="mb-3 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg p-3 flex flex-col items-start gap-2">
              <div class="flex items-start gap-2.5">
                <BellRing class="text-[var(--accent-primary)] flex-shrink-0 mt-0.5" :size="16" />
                <div>
                  <h4 class="text-[0.82rem] font-semibold text-[var(--text-primary)] mb-0.5">Enable Push Notifications</h4>
                  <p class="text-[0.75rem] text-[var(--text-secondary)] leading-snug">Get instant updates for book requests, returns, and security alerts.</p>
                </div>
              </div>
              <button @click="notifStore.subscribeToPushNotifications()" class="classic-btn-primary w-full px-3 py-1.5 text-[0.76rem] flex items-center justify-center gap-1.5 cursor-pointer">
                <Bell :size="12" /> Enable Notifications
              </button>
            </div>

            <div v-else-if="notifStore.pushPermission === 'denied'" class="mb-3 bg-[var(--danger-bg)] border border-[var(--danger)]/25 rounded-lg p-3 flex items-start gap-2.5">
              <AlertTriangle class="text-[var(--danger)] flex-shrink-0 mt-0.5" :size="16" />
              <div>
                <h4 class="text-[0.82rem] font-semibold text-[var(--danger)] mb-0.5">Notifications Blocked</h4>
                <p class="text-[0.75rem] text-[var(--text-secondary)] leading-snug">Enable notifications in your browser settings to receive updates.</p>
              </div>
            </div>

            <!-- Empty State -->
            <div v-if="notifStore.notifications.length === 0" key="empty-state" class="text-center py-10 px-4 text-[var(--text-muted)] flex flex-col items-center justify-center">
              <BellOff :size="26" class="text-[var(--text-muted)] opacity-50 mb-2.5" />
              <h4 class="font-serif-classic text-[0.95rem] font-bold text-[var(--text-primary)] mb-1">{{ localeStore.t('noNotifications') }}</h4>
              <p class="text-[0.78rem] leading-relaxed max-w-[210px]">{{ localeStore.t('allCaughtUp') }}</p>
            </div>

            <!-- Notification Items -->
            <TransitionGroup v-else name="notif-list" tag="div" class="flex flex-col gap-2 relative w-full">
              <div 
                v-for="item in notifStore.notifications" 
                :key="item.id"
                class="group flex items-start gap-2.5 p-3 rounded-lg bg-[var(--bg-primary)] border cursor-pointer transition-colors relative overflow-hidden"
                :class="[
                  !item.read ? 'border-[var(--accent-primary)]/40 bg-[var(--bg-secondary)]' : 'border-[var(--border-color)] hover:border-[var(--border-strong)]'
                ]"
                @click="notifStore.markAsRead(item.id)"
              >
                <div v-if="!item.read" class="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-primary)]"></div>

                <!-- Status Icon -->
                <div class="mt-0.5 flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center border" :class="getIconWrapperClass(item)">
                  <component :is="getIcon(item)" :size="14" :class="getIconColorClass(item)" />
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-start gap-2 mb-0.5">
                    <h4 class="text-[0.82rem] font-semibold leading-tight flex items-center gap-1.5 m-0" :class="!item.read ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'">
                      {{ getTranslatedNotification(item).title }}
                      <span v-if="!item.read" class="inline-flex rounded-full h-1.5 w-1.5 shrink-0" :class="getDotColor(item, true)"></span>
                    </h4>
                    <span class="text-[0.66rem] font-medium text-[var(--text-muted)] whitespace-nowrap tabular-nums">{{ formatTime(item.timestamp) }}</span>
                  </div>
                  
                  <p class="text-[0.76rem] text-[var(--text-secondary)] leading-snug m-0" :class="localeStore.currentLang === 'km' ? 'font-khmer' : ''">
                    {{ getTranslatedNotification(item).message }}
                  </p>
                </div>

                <!-- Delete Button (Reveals on hover) -->
                <button 
                  @click.stop="handleRemove(item.id)" 
                  class="absolute right-2 bottom-2 bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-muted)] cursor-pointer p-1 rounded-md transition-all opacity-0 group-hover:opacity-100 hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] disabled:opacity-50"
                  title="Remove"
                  :disabled="deletingId === item.id"
                >
                  <Loader2 v-if="deletingId === item.id" :size="12" class="animate-spin" />
                  <Trash2 v-else :size="12" />
                </button>
              </div>
            </TransitionGroup>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useNotificationsStore } from '../stores/notifications';
import { useLocaleStore } from '../stores/locale';
import { Bell, X, CheckCheck, Trash2, BellOff, Info, AlertTriangle, ShieldAlert, CheckCircle2, Loader2, BookOpen, XCircle, AlertCircle, BellRing } from 'lucide-vue-next';

const notifStore = useNotificationsStore();
const localeStore = useLocaleStore();

const getTranslatedNotification = (item) => {
  const isKm = localeStore.currentLang === 'km';
  if (!isKm) return { title: item.title, message: item.message };

  let title = item.title;
  let message = item.message;

  if (title === 'Book Request Approved! 🎉') title = 'សំណើសុំសៀវភៅត្រូវបានអនុម័ត! 🎉';
  else if (title === 'Book Request Declined') title = 'សំណើសុំសៀវភៅត្រូវបានបដិសេធ';
  else if (title === 'Book Returned Successfully') title = 'ការសងសៀវភៅទទួលបានជោគជ័យ';
  else if (title === 'Security Alert: New Login') title = 'បម្រាមសុវត្ថិភាព៖ ការចូលប្រើប្រាស់ថ្មី';
  else if (title === 'Security Alert: New Login (2FA Verified)') title = 'បម្រាមសុវត្ថិភាព៖ ការចូលប្រើប្រាស់ថ្មី (2FA បានផ្ទៀងផ្ទាត់)';

  if (message.startsWith('Your request for "') && message.includes('" has been approved.')) {
    const bookTitle = message.match(/Your request for "(.*?)" has been approved./)?.[1] || '';
    message = `សំណើសុំសៀវភៅ "${bookTitle}" របស់អ្នកត្រូវបានអនុម័ត។ សូមមកយកពីបណ្ណាល័យ។`;
  }
  else if (message.startsWith('Your request for "') && message.includes('" was declined.')) {
    const bookTitle = message.match(/Your request for "(.*?)" was declined./)?.[1] || '';
    const reason = message.match(/Reason: (.*)/)?.[1] || '';
    message = `សំណើសុំសៀវភៅ "${bookTitle}" របស់អ្នកត្រូវបានបដិសេធ។ ${reason ? 'មូលហេតុ៖ ' + reason : ''}`;
  }
  else if (message.startsWith('Your borrowed book "') && message.includes('" has been marked as returned.')) {
    const bookTitle = message.match(/Your borrowed book "(.*?)" has been marked as returned./)?.[1] || '';
    message = `សៀវភៅ "${bookTitle}" ដែលអ្នកបានខ្ចីត្រូវបានកត់ត្រាថាបានសងហើយ។ សូមអរគុណ!`;
  }
  else if (message.startsWith('A new login was detected on your account from')) {
    const match = message.match(/from (.*?) in (.*?)\./);
    if (match) {
      const device = match[1];
      const loc = match[2];
      if (message.includes('If this wasn\'t you, please secure your account immediately.')) {
        message = `ការចូលប្រើប្រាស់ថ្មីត្រូវបានរកឃើញនៅលើគណនីរបស់អ្នកពី ${device} នៅ ${loc}។ ប្រសិនបើនេះមិនមែនជាអ្នកទេ សូមការពារគណនីរបស់អ្នកភ្លាមៗ។`;
      } else {
        message = `ការចូលប្រើប្រាស់ថ្មីត្រូវបានរកឃើញនៅលើគណនីរបស់អ្នកពី ${device} នៅ ${loc}។`;
      }
    }
  }

  return { title, message };
};

const deletingId = ref(null);
const isClearingAll = ref(false);
const isMarkingAllRead = ref(false);

async function handleRemove(id) {
  if (deletingId.value) return;
  deletingId.value = id;
  await notifStore.removeNotification(id);
  deletingId.value = null;
}

async function handleClearAll() {
  if (isClearingAll.value) return;
  isClearingAll.value = true;
  await notifStore.clearAll();
  isClearingAll.value = false;
}

async function handleMarkAllRead() {
  if (isMarkingAllRead.value) return;
  isMarkingAllRead.value = true;
  await notifStore.markAllAsRead();
  isMarkingAllRead.value = false;
}

const now = ref(Date.now());
let timer = null;

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now();
  }, 60000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

function formatTime(timestamp) {
  if (!timestamp) return 'Just now';
  const diff = Math.max(0, now.value - timestamp);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  return `${days}d ago`;
}

// Visual mapping helpers
function getIcon(item) {
  const t = (item.title || '').toLowerCase();
  if (t.includes('approved') || t.includes('success')) return CheckCircle2;
  if (t.includes('declined') || t.includes('rejected') || t.includes('failed')) return XCircle;
  if (t.includes('request') || t.includes('book')) return BookOpen;
  if (t.includes('alert') || t.includes('warning')) return AlertCircle;
  return Info;
}

function getIconColorClass(item) {
  const t = (item.title || '').toLowerCase();
  if (t.includes('approved') || t.includes('success')) return 'text-emerald-500';
  if (t.includes('declined') || t.includes('rejected') || t.includes('failed')) return 'text-rose-500';
  if (t.includes('request') || t.includes('book')) return 'text-[var(--accent-primary)]';
  if (t.includes('alert') || t.includes('warning')) return 'text-amber-500';
  return 'text-blue-500';
}

function getIconWrapperClass(item) {
  const t = (item.title || '').toLowerCase();
  if (t.includes('approved') || t.includes('success')) return 'bg-emerald-500/10 border-emerald-500/20';
  if (t.includes('declined') || t.includes('rejected') || t.includes('failed')) return 'bg-rose-500/10 border-rose-500/20';
  if (t.includes('request') || t.includes('book')) return 'bg-[var(--accent-primary)]/10 border-[var(--border-color)]';
  if (t.includes('alert') || t.includes('warning')) return 'bg-amber-500/10 border-amber-500/20';
  return 'bg-blue-500/10 border-blue-500/20';
}

function getDotColor(item, solid = false) {
  const t = (item.title || '').toLowerCase();
  if (t.includes('approved') || t.includes('success')) return solid ? 'bg-emerald-500' : 'bg-emerald-400';
  if (t.includes('declined') || t.includes('rejected') || t.includes('failed')) return solid ? 'bg-rose-500' : 'bg-rose-400';
  if (t.includes('request') || t.includes('book')) return solid ? 'bg-[var(--accent-primary)]' : 'bg-indigo-400';
  if (t.includes('alert') || t.includes('warning')) return solid ? 'bg-amber-500' : 'bg-amber-400';
  return solid ? 'bg-blue-500' : 'bg-blue-400';
}
</script>

<style scoped>
/* Animations */
.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.2s ease;
}

.drawer-fade-enter-active .notif-drawer-content,
.drawer-fade-leave-active .notif-drawer-content {
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease;
}

.drawer-fade-enter-from,
.drawer-fade-leave-to {
  opacity: 0;
}

.drawer-fade-enter-from .notif-drawer-content,
.drawer-fade-leave-to .notif-drawer-content {
  opacity: 0;
  transform: translateY(-8px) scale(0.97);
}

/* Notification List Animations */
.notif-list-move,
.notif-list-enter-active,
.notif-list-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
}

.notif-list-enter-from {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.notif-list-leave-to {
  opacity: 0;
  transform: translateX(40px) scale(0.95);
}

.notif-list-leave-active {
  position: absolute;
  left: 0;
  right: 0;
}

.animate-pulse-slow {
  animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.scale-fade-enter-active,
.scale-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.scale-fade-enter-from,
.scale-fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
