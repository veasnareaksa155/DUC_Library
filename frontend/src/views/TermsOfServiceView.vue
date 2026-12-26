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
        <h1 class="font-serif-classic text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">Terms of Service</h1>
        <p class="text-[0.82rem] text-[var(--text-muted)] mt-1">Last updated: December 2026</p>
      </div>

      <div class="space-y-5 text-[0.9rem] text-[var(--text-secondary)] leading-relaxed">
        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">1. Acceptance of Terms</h2>
          <p>
            By accessing and using DUC Library, you agree to comply with Dewey International University library policies and these Terms of Service.
          </p>
        </section>

        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">2. Account Responsibility</h2>
          <p>
            You are responsible for maintaining the confidentiality of your student account credentials and any connected Google Sign-In access.
          </p>
        </section>

        <section>
          <h2 class="text-[1rem] font-bold text-[var(--text-primary)] mb-1.5">3. Borrowing &amp; Digital Resources</h2>
          <p>
            Physical books must be returned on or before the due date. Digital books and academic archives are provided for educational and personal study use only.
          </p>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ArrowLeft } from 'lucide-vue-next';
</script>
