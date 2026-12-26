<template>
  <div class="min-h-screen flex items-center justify-center px-6 py-12 bg-[var(--bg-primary)]">
    <div class="w-full max-w-[420px] animate-fade-in">
      <div class="px-9 py-10 max-sm:px-6 max-sm:py-8 rounded-[var(--radius-lg)] bg-[var(--bg-card)] border border-[var(--border-color)] shadow-[var(--shadow-subtle)]">
        <header class="text-center mb-7">
          <img src="/duc-logo.png" alt="DUC Logo" class="h-11 w-auto mx-auto mb-4" />
          <h2 class="font-serif-classic text-[1.75rem] font-bold text-[var(--text-primary)] tracking-tight mb-1">Create Account</h2>
          <p class="text-[0.88rem] text-[var(--text-secondary)]">Join DUC Library to borrow and read online</p>
        </header>

        <form @submit.prevent="handleRegister" class="flex flex-col gap-4">
          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Full Name</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <User :size="16" />
              </div>
              <input v-model="name" type="text" placeholder="John Doe" required class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
            </div>
          </div>

          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Email Address</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <Mail :size="16" />
              </div>
              <input v-model="email" type="email" placeholder="john@example.com" required class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
            </div>
          </div>

          <div>
            <label class="block text-[0.72rem] font-semibold uppercase tracking-[0.09em] mb-1.5 text-[var(--text-secondary)]">Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                <Lock :size="16" />
              </div>
              <input v-model="password" type="password" placeholder="••••••••" required minlength="6" class="w-full bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-[0.92rem] rounded-[var(--radius-md)] pl-10 pr-4 py-2.5 focus:outline-none focus:border-[var(--accent-primary)] placeholder:text-[var(--text-muted)]/60" />
            </div>
          </div>

          <div v-if="authStore.error" class="flex items-center gap-2 bg-[var(--danger-bg)] border border-[var(--danger)]/25 text-[var(--danger)] font-medium p-3 rounded-[var(--radius-md)] text-[0.84rem] mt-1">
            <AlertCircle :size="16" class="shrink-0" /> {{ authStore.error }}
          </div>

          <button type="submit" class="classic-btn-primary w-full mt-2 py-2.5 text-[0.92rem] flex items-center justify-center gap-2 cursor-pointer" :disabled="authStore.loading">
            <UserCheck :size="17" />
            {{ authStore.loading ? 'Creating Account...' : 'Register' }}
          </button>
        </form>

        <footer class="text-center mt-6 text-[0.86rem] text-[var(--text-secondary)] pt-5 border-t border-[var(--border-color)]">
          <p class="m-0">Already have an account? <router-link to="/login" class="text-[var(--accent-primary)] font-semibold hover:underline">Sign in</router-link></p>
        </footer>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import { UserPlus, User, Mail, Lock, UserCheck, AlertCircle } from 'lucide-vue-next';

const authStore = useAuthStore();
const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');

async function handleRegister() {
  try {
    await authStore.register(name.value, email.value, password.value);
    router.push('/');
  } catch (err) {
    // handled by store
  }
}
</script>

