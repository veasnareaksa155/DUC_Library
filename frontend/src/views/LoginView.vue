<template>
  <div class="min-h-screen w-full flex bg-[var(--bg-primary)] overflow-hidden">
    <!-- Left Side: Login Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 max-sm:p-5 relative z-10">
      <div class="w-full max-w-[390px] animate-fade-in">
        
        <header class="mb-8">
          <div class="inline-flex items-center gap-2.5 mb-5">
            <img src="/duc-logo.png" alt="DUC Logo" class="h-9 w-auto object-contain" />
            <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">Student & Staff Portal</span>
          </div>
          <h2 class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight mb-1.5">
            {{ step === '2fa' ? 'Two-Factor Verification' : localeStore.t('welcomeBack') }}
          </h2>
          <p class="text-[0.92rem] text-[var(--text-secondary)]">
            {{ step === '2fa' ? 'Enter the 6-digit code from your authenticator app.' : localeStore.t('signInAccount') }}
          </p>
        </header>

        <form v-if="step === 'login'" @submit.prevent="handleLogin" class="flex flex-col gap-5">
          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Student ID / Username / Email</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <Mail :size="16" />
              </div>
              <input v-model="email" type="text" placeholder="e.g. DUC2024...." required class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
            </div>
          </div>

          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <Lock :size="16" />
              </div>
              <input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="••••••••" required class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-11 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
              <button type="button" @click="showPassword = !showPassword" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors bg-transparent border-none">
                <Eye v-if="!showPassword" :size="16" />
                <EyeOff v-else :size="16" />
              </button>
            </div>
          </div>

          <div v-if="authStore.error" class="flex items-center gap-2.5 bg-[var(--danger-bg)] border border-[var(--danger)]/25 text-[var(--danger)] font-medium p-3 rounded-[var(--radius-md)] text-[0.84rem]">
            <AlertCircle :size="16" class="shrink-0" /> {{ authStore.error }}
          </div>

          <button type="submit" class="classic-btn-primary w-full mt-2 py-2.5 text-[0.92rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="authStore.loading || googleLoading">
            <LogIn v-if="!authStore.loading" :size="17" />
            <div v-else class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            {{ authStore.loading ? localeStore.t('signingIn') : localeStore.t('signIn') }}
          </button>

          <div class="w-full flex items-center gap-3 my-1">
            <div class="h-px flex-1 bg-[var(--border-strong)]"></div>
            <span class="text-[0.75rem] uppercase tracking-wider text-[var(--text-muted)] font-semibold shrink-0">or</span>
            <div class="h-px flex-1 bg-[var(--border-strong)]"></div>
          </div>

          <button type="button" @click="handleGoogleLogin" :disabled="authStore.loading || googleLoading" class="w-full py-2.5 px-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] text-[0.9rem] font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-60">
            <div v-if="googleLoading" class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            <svg v-else class="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {{ localeStore.t('continueWithGoogle') }}
          </button>

          <div class="text-center mt-2">
            <router-link to="/" class="text-[0.84rem] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft :size="15" /> Return to Library
            </router-link>
          </div>
        </form>

        <form v-else-if="step === '2fa'" @submit.prevent="handleVerify2FA" class="flex flex-col gap-5">
          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-2 text-[var(--text-secondary)]">Authentication Code</label>
            <OTPInput v-model="otpCode" />
          </div>

          <div v-if="authStore.error" class="flex items-center gap-2.5 bg-[var(--danger-bg)] border border-[var(--danger)]/25 text-[var(--danger)] font-medium p-3 rounded-[var(--radius-md)] text-[0.84rem]">
            <AlertCircle :size="16" class="shrink-0" /> {{ authStore.error }}
          </div>

          <div class="flex gap-3 mt-2">
            <button type="button" @click="step = 'login'; authStore.error = ''" class="classic-btn-secondary w-1/3 py-2.5 text-[0.9rem] flex items-center justify-center disabled:opacity-50 cursor-pointer" :disabled="authStore.loading">
              Back
            </button>
            <button type="submit" class="classic-btn-primary flex-1 py-2.5 text-[0.9rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="authStore.loading">
              <div v-if="authStore.loading" class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
              <span v-else>Verify</span>
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Right Side: Classic Academic Library Panel -->
    <div class="hidden lg:flex lg:w-1/2 relative bg-[#15243A] border-l border-[var(--border-color)] overflow-hidden items-center justify-center p-12">
      <img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80" alt="University Library" class="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div class="absolute inset-0 bg-gradient-to-b from-[#15243A]/75 via-[#15243A]/80 to-[#0F1B2C]/95"></div>

      <!-- Framed Classic Emblem Card -->
      <div class="relative z-20 w-full max-w-[420px] p-10 border border-[#C6A15B]/35 bg-[#121E30]/70 text-center">
        <div class="w-20 h-20 rounded-full bg-white p-3 mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <img src="/duc-logo.png" alt="DUC Logo" class="w-full h-full object-contain" />
        </div>
        <div class="w-12 h-px bg-[#C6A15B]/60 mx-auto mb-5"></div>
        <h3 class="font-serif-classic text-[2rem] font-bold text-[#F5F2EB] tracking-tight leading-tight mb-3">
          DUC Digital Library
        </h3>
        <p class="text-[0.94rem] text-[#C8CDD5] leading-relaxed">
          Access thousands of academic resources, technical volumes, and university archives anywhere, anytime.
        </p>
        <div class="w-12 h-px bg-[#C6A15B]/60 mx-auto mt-6 mb-4"></div>
        <span class="text-[0.66rem] uppercase tracking-[0.18em] text-[#DEC286] font-semibold">Dewey International University</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useNotificationsStore } from '../stores/notifications';
import { useLocaleStore } from '../stores/locale';
import { useRouter, useRoute } from 'vue-router';
import OTPInput from '../components/OTPInput.vue';
import { requestGoogleAccessToken } from '../utils/googleAuth';
import { BookOpen, Mail, Lock, LogIn, User, AlertCircle, Eye, EyeOff, ShieldCheck, ArrowLeft } from 'lucide-vue-next';

const authStore = useAuthStore();
const notifStore = useNotificationsStore();
const localeStore = useLocaleStore();
const router = useRouter();
const route = useRoute();

const step = ref('login');
const tempToken = ref('');
const otpCode = ref('');

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const googleLoading = ref(false);

async function handleLogin() {
  try {
    const res = await authStore.loginUser(email.value, password.value);
    if (res && res.require2FA) {
      tempToken.value = res.tempToken;
      step.value = '2fa';
      authStore.error = '';
      return;
    }

    if (notifStore.pushPermission === 'default' && !localStorage.getItem('duc_push_prompt_dismissed')) {
      notifStore.showPrompt = true;
    }

    const redirectPath = route.query.redirect || '/';
    router.push(redirectPath);
  } catch (err) {
    // handled by store
  }
}

async function handleGoogleLogin() {
  googleLoading.value = true;
  authStore.error = '';
  try {
    const accessToken = await requestGoogleAccessToken();
    const res = await authStore.loginWithGoogle(accessToken, 'user');
    if (res && res.require2FA) {
      tempToken.value = res.tempToken;
      step.value = '2fa';
      authStore.error = '';
      return;
    }

    if (notifStore.pushPermission === 'default' && !localStorage.getItem('duc_push_prompt_dismissed')) {
      notifStore.showPrompt = true;
    }

    const redirectPath = route.query.redirect || '/';
    router.push(redirectPath);
  } catch (err) {
    if (!authStore.error) {
      authStore.error = err.message || 'Google login failed';
    }
  } finally {
    googleLoading.value = false;
  }
}

async function handleVerify2FA() {
  try {
    const res = await authStore.verify2FALogin(tempToken.value, otpCode.value, 'user');
    
    if (notifStore.pushPermission === 'default' && !localStorage.getItem('duc_push_prompt_dismissed')) {
      notifStore.showPrompt = true;
    }

    const redirectPath = route.query.redirect || '/';
    router.push(redirectPath);
  } catch (err) {
    // handled by store
  }
}
</script>


