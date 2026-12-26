<template>
  <div class="flex flex-col h-full rounded-[var(--radius-lg)] overflow-hidden bg-[var(--bg-card)] border border-[var(--border-color)] animate-pulse">
    <!-- Image Skeleton -->
    <div class="p-3 pb-0">
      <div class="w-full aspect-[4/5] rounded-[var(--radius-md)] bg-[var(--bg-secondary)] shrink-0"></div>
    </div>
    
    <!-- Content Skeleton -->
    <div class="p-3.5 pt-3 flex flex-col flex-1">
      <div class="h-2.5 bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] w-1/3 mb-2"></div>
      <div class="h-3.5 bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] w-full mb-1.5"></div>
      <div class="h-3.5 bg-[var(--bg-secondary)] rounded-[var(--radius-sm)] w-2/3 mb-4"></div>
      
      <div class="flex items-center gap-2 mt-auto pt-2 border-t border-[var(--border-color)]">
        <div class="flex-1 h-8 rounded-[var(--radius-md)] bg-[var(--bg-secondary)]"></div>
        <div class="flex-1 h-8 rounded-[var(--radius-md)] bg-[var(--bg-secondary)]"></div>
      </div>
    </div>
  </div>
</template>
