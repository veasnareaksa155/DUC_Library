<template>
  <Transition name="confirm-fade">
    <div v-if="confirmStore.isOpen" class="fixed inset-0 z-[999999] flex items-center justify-center p-4">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200" @click="confirmStore.cancel"></div>

      <!-- Modal Content -->
      <Transition name="confirm-scale" appear>
        <div class="relative w-full max-w-sm bg-[var(--bg-card)] rounded-[var(--radius-lg)] p-6 shadow-[var(--shadow-panel)] border border-[var(--border-color)] overflow-hidden text-left">
          
          <div class="flex items-start gap-3.5">
            <!-- Icon -->
            <div class="shrink-0 flex items-center justify-center w-9 h-9 rounded-full mt-0.5"
                 :class="{
                   'bg-[var(--danger-bg)] text-[var(--danger)]': confirmStore.type === 'danger',
                   'bg-[var(--warning-bg)] text-[var(--warning)]': confirmStore.type === 'warning',
                   'bg-[var(--info-bg)] text-[var(--info)]': confirmStore.type === 'info'
                 }">
              <LogOut v-if="confirmStore.title.toLowerCase().includes('log out')" :size="18" />
              <AlertTriangle v-else-if="confirmStore.type === 'danger' || confirmStore.type === 'warning'" :size="18" />
              <Info v-else :size="18" />
            </div>

            <!-- Text content -->
            <div class="flex-1 min-w-0">
              <h3 class="font-serif-classic text-[1.1rem] font-bold text-[var(--text-primary)] mb-1 tracking-tight">{{ confirmStore.title }}</h3>
              <p class="text-[0.88rem] text-[var(--text-secondary)] leading-relaxed m-0">{{ confirmStore.message }}</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="mt-6 flex items-center justify-end gap-2.5">
            <button @click="confirmStore.cancel" class="classic-btn-secondary px-4 py-1.5 text-[0.85rem] cursor-pointer">
              {{ confirmStore.cancelText }}
            </button>
            <button @click="confirmStore.confirm" class="px-4 py-1.5 rounded-[var(--radius-md)] font-semibold text-[0.85rem] text-white transition-opacity hover:opacity-90 cursor-pointer border-none"
                    :class="{
                      'bg-[var(--danger)]': confirmStore.type === 'danger',
                      'bg-[var(--warning)]': confirmStore.type === 'warning',
                      'classic-btn-primary': confirmStore.type === 'info'
                    }">
              {{ confirmStore.confirmText }}
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { useConfirmStore } from '../stores/confirm';
import { LogOut, AlertTriangle, Info } from 'lucide-vue-next';
import { toRef } from 'vue';
import { useModalScrollLock } from '../composables/useModalScrollLock';

const confirmStore = useConfirmStore();

useModalScrollLock(toRef(confirmStore, 'isOpen'));
</script>

<style scoped>
.confirm-fade-enter-active,
.confirm-fade-leave-active {
  transition: opacity 0.3s ease;
}
.confirm-fade-enter-from,
.confirm-fade-leave-to {
  opacity: 0;
}

.confirm-scale-enter-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.confirm-scale-leave-active {
  transition: all 0.3s cubic-bezier(0.36, 0, 0.66, -0.56);
}
.confirm-scale-enter-from {
  opacity: 0;
  transform: scale(0.9) translateY(20px);
}
.confirm-scale-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(10px);
}
</style>
