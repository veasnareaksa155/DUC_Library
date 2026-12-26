<template>
  <div class="min-h-screen w-full flex bg-[var(--bg-primary)] overflow-hidden">
    <!-- Left Side: Login Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8 max-sm:p-5 relative z-10">
      <div class="w-full max-w-[390px] animate-fade-in">
        
        <header class="mb-8 text-center lg:text-left">
          <div class="inline-flex items-center gap-2.5 mb-5">
            <img src="/duc-logo.png" alt="DUC Logo" class="h-9 w-auto object-contain" />
            <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">Administration</span>
          </div>
          <h2 class="font-serif-classic text-[2rem] font-bold text-[var(--text-primary)] tracking-tight mb-1.5">
            {{ step === '2fa' ? 'Two-Factor Verification' : 'Admin Portal' }}
          </h2>
          <p class="text-[0.92rem] text-[var(--text-secondary)]">
            {{ step === '2fa' ? 'Enter the 6-digit code from your authenticator app.' : 'Sign in to manage the library system' }}
          </p>
        </header>

        <form v-if="step === 'login'" @submit.prevent="handleAdminLogin" class="flex flex-col gap-5">
          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Admin Username</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <User :size="16" />
              </div>
              <input v-model="email" type="text" placeholder="admin" required class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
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

          <div v-if="localError || authStore.error" class="flex items-center gap-2.5 bg-[var(--danger-bg)] border border-[var(--danger)]/25 text-[var(--danger)] font-medium p-3 rounded-[var(--radius-md)] text-[0.84rem]">
            <AlertCircle :size="16" class="shrink-0" /> {{ localError || authStore.error }}
          </div>

          <button type="submit" class="classic-btn-primary w-full mt-2 py-2.5 text-[0.92rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="authStore.loading">
            <LogIn v-if="!authStore.loading" :size="17" />
            <div v-else class="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            {{ authStore.loading ? 'Authenticating...' : 'Sign In as Admin' }}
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

          <div v-if="localError || authStore.error" class="flex items-center gap-2.5 bg-[var(--danger-bg)] border border-[var(--danger)]/25 text-[var(--danger)] font-medium p-3 rounded-[var(--radius-md)] text-[0.84rem]">
            <AlertCircle :size="16" class="shrink-0" /> {{ localError || authStore.error }}
          </div>

          <div class="flex gap-3 mt-2">
            <button type="button" @click="step = 'login'; authStore.error = ''; localError = ''" class="classic-btn-secondary w-1/3 py-2.5 text-[0.9rem] flex items-center justify-center disabled:opacity-50 cursor-pointer" :disabled="authStore.loading">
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

    <!-- Right Side: Classic Academic Admin Panel -->
    <div class="hidden lg:flex lg:w-1/2 relative bg-[#15243A] border-l border-[var(--border-color)] overflow-hidden items-center justify-center p-12">
      <img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80" alt="Library Archives" class="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div class="absolute inset-0 bg-gradient-to-b from-[#15243A]/75 via-[#15243A]/85 to-[#0F1B2C]/95"></div>

      <div class="relative z-20 w-full max-w-[420px] p-10 border border-[#C6A15B]/35 bg-[#121E30]/75 text-center">
        <div class="w-20 h-20 rounded-full bg-white p-3 mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <img src="/duc-logo.png" alt="DUC Logo" class="w-full h-full object-contain" />
        </div>
        <div class="w-12 h-px bg-[#C6A15B]/60 mx-auto mb-5"></div>
        <h3 class="font-serif-classic text-[2rem] font-bold text-[#F5F2EB] tracking-tight leading-tight mb-3">
          DUC Admin Console
        </h3>
        <p class="text-[0.94rem] text-[#C8CDD5] leading-relaxed">
          Secure portal to manage library resources, review borrowing requests, and oversee the academic catalog.
        </p>
        <div class="w-12 h-px bg-[#C6A15B]/60 mx-auto mt-6 mb-4"></div>
        <span class="text-[0.66rem] uppercase tracking-[0.18em] text-[#DEC286] font-semibold">Restricted Access</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useRouter, useRoute } from 'vue-router';
import OTPInput from '../../components/OTPInput.vue';
import { BookOpen, Mail, Lock, LogIn, User, AlertCircle, ArrowLeft, Eye, EyeOff, ShieldCheck } from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();
const route = useRoute();

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const localError = ref('');

const step = ref('login');
const tempToken = ref('');
const otpCode = ref('');

async function handleAdminLogin() {
  localError.value = '';
  try {
    const res = await authStore.loginAdmin(email.value, password.value);
    
    if (res && res.require2FA) {
      tempToken.value = res.tempToken;
      step.value = '2fa';
      authStore.error = '';
      return;
    }

    if (res.user.role !== 'admin') {
      authStore.logout();
      localError.value = 'Access Denied: You do not have administrator privileges.';
      return;
    }

    const redirectPath = route.query.redirect || '/admin';
    router.push(redirectPath);
  } catch (err) {
    // Error is handled by store (authStore.error)
  }
}

async function handleVerify2FA() {
  localError.value = '';
  try {
    const res = await authStore.verify2FALogin(tempToken.value, otpCode.value, 'admin');
    
    if (res.user.role !== 'admin') {
      authStore.logout();
      localError.value = 'Access Denied: You do not have administrator privileges.';
      return;
    }

    const redirectPath = route.query.redirect || '/admin';
    router.push(redirectPath);
  } catch (err) {
    // handled by store
  }
}
</script>
