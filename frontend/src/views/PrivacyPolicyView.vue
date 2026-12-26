<template>
  <div class="max-w-[900px] mx-auto px-4 lg:px-6 pt-8 pb-16">
    <div class="mb-6">
      <router-link to="/" class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] text-[0.84rem] font-semibold transition-colors no-underline">
        <ArrowLeft :size="15" />
        <span>Back to DUC Library</span>
      </router-link>
    </div>

    <div class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 sm:p-8 shadow-[var(--shadow-subtle)]">
      <div class="border-b border-[var(--border-color)] pb-4 mb-6">
        <span class="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">Dewey International University</span>
        <h1 class="font-serif-classic text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">Privacy Policy</h1>
        <p class="text-[0.82rem] text-[var(--text-muted)] mt-1">Last updated: December 2026</p>
      </div>

      <div class="space-y-5 text-[0.9rem] text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">1. Information We Collect</h2>
          <p>
            DUC Library collects only the information necessary to provide digital library services, book borrowing, and student authentication. When you sign in or connect your Google account, we receive your basic Google profile information (name, email address, and profile picture) and a unique Google account identifier.
          </p>
        </section>

        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">2. How We Use Your Information</h2>
          <p>
            Your information is used solely to authenticate your library account, manage physical and digital book borrowings, display your profile, and send important security or borrowing notifications.
          </p>
        </section>

        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">3. Data Sharing &amp; Security</h2>
          <p>
            We do not sell, rent, or share your personal information or Google account data with third parties. You may disconnect your Google account at any time from <strong>Settings → Security</strong>.
          </p>
        </section>

        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact the DUC Library administration at
            <a href="mailto:pespheak167@gmail.com" class="text-[var(--accent-primary)] hover:underline font-medium">pespheak167@gmail.com</a>.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft } from 'lucide-vue-next';
</script>
