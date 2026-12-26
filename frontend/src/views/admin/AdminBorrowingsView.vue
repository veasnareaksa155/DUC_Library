<template>
<main class="flex-1 min-w-0 py-7 px-8 pb-16 max-[900px]:px-4 max-w-none relative print:w-full print:px-0 print:py-0 print:pb-0">
      <!-- Clean Classic Header -->
      <header class="mb-7 pb-5 border-b border-[var(--border-color)] flex items-end justify-between gap-4 flex-wrap print:hidden">
        <div>
          <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)] block mb-1">Circulation Desk</span>
          <h1 class="font-serif-classic text-[1.9rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">Requests Management</h1>
          <p class="text-[0.9rem] text-[var(--text-secondary)] mt-1">Approve student book requests, record returns, or review pending applications.</p>
        </div>
        <button @click="printTable" class="classic-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-[0.83rem] whitespace-nowrap cursor-pointer">
          <Printer :size="15" />
          <span>Export PDF</span>
        </button>
      </header>

      <!-- Print Header (Hidden on screen, visible on print) -->
      <div class="hidden print:flex w-full mb-8 flex-col text-black">
        <div class="flex justify-between items-start w-full">
          <!-- Left: Logo & Uni Name -->
          <div class="flex flex-col items-center w-[250px] text-center">
            <img src="/duc-logo.png" alt="DUC Logo" class="w-[80px] h-[80px] object-contain mb-2" />
            <span class="text-[16px]" style="font-family: 'Moul', serif;">សាកលវិទ្យាល័យឌីជីថលកម្ពុជា</span>
            <span class="text-[16px]" style="font-family: 'Moul', serif;">បណ្ណាល័យសិក្សា</span>
          </div>

          <!-- Center: Kingdom & Nation Religion King -->
          <div class="flex flex-col items-center flex-1 mt-2">
            <span class="text-[19px]" style="font-family: 'Moul', serif;">ព្រះរាជាណាចក្រកម្ពុជា</span>
            <span class="text-[18px] mt-1" style="z-index: 2; font-family: 'Moul', serif;">ជាតិ សាសនា ព្រះមហាក្សត្រ</span>
            <img src="/khmer-ornament.png" alt="line" style="transform: rotate(-1deg); z-index: 1; margin-top: -20px;" class="h-[60px] mt-4 opacity-80" />
            
            <div class="mt-12 flex flex-col items-center">
              <span class="text-[16px]" style="font-family: 'Moul', serif;">របាយការណ៍ខ្ចីសៀវភៅ</span>
              <span class="text-[15px] mt-3 font-bold" style="font-family: 'Siemreap', sans-serif;">កាលបរិច្ឆេទ ៖ {{ printDateText }}</span>
            </div>
          </div>
          
          <!-- Right: Spacer for balance -->
          <div class="w-[250px]"></div>
        </div>
      </div>

      <!-- Main Table Card -->
      <div class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-[var(--shadow-subtle)] overflow-hidden flex flex-col print:shadow-none print:border-none print:bg-transparent">
        
        <!-- Row 1: Underline Status Tabs -->
        <div class="px-5 border-b border-[var(--border-color)] flex items-center gap-1 overflow-x-auto scrollbar-none print:hidden">
          <button 
            v-for="tab in ['all', 'pending', 'approved', 'returned', 'rejected']" 
            :key="tab"
            @click="activeFilter = tab"
            class="relative px-3.5 py-3 text-[0.84rem] transition-colors capitalize whitespace-nowrap shrink-0 flex items-center gap-2 bg-transparent border-none cursor-pointer"
            :class="activeFilter === tab ? 'text-[var(--accent-primary)] font-semibold after:content-[\'\'] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-[2px] after:bg-[var(--accent-primary)]' : 'text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]'"
          >
            {{ tab }}
            <span v-if="tab === 'pending' && pendingCount > 0" class="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-[var(--radius-sm)] text-[0.66rem] font-semibold tabular-nums bg-[var(--danger-bg)] text-[var(--danger)] border border-[var(--danger)]/20">
              {{ pendingCount }}
            </span>
          </button>
        </div>

        <!-- Row 2: Clean Filter & Search Toolbar -->
        <div class="px-5 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 flex items-center justify-between gap-3 flex-wrap print:hidden">
          <!-- Roomy Search Input -->
          <div class="relative flex items-center flex-1 min-w-[240px] max-w-[380px] h-[36px] bg-[var(--bg-input)] border border-[var(--border-color)] rounded-[var(--radius-md)] focus-within:border-[var(--accent-primary)] transition-colors">
            <Search :size="15" class="ml-3 text-[var(--text-muted)] shrink-0" />
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="Search name, email, book..." 
              class="bg-transparent border-none outline-none text-[0.84rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] w-full px-2.5 py-1 h-full focus:shadow-none"
            />
            <button v-if="searchQuery" @click="searchQuery = ''" class="pr-2.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center h-full bg-transparent border-none cursor-pointer">
              <X :size="14" />
            </button>
          </div>

          <!-- Date Filters -->
          <div class="flex items-center gap-2 flex-wrap">
            <!-- All / Today Toggle -->
            <div class="flex items-center bg-[var(--bg-input)] rounded-[var(--radius-md)] p-0.5 border border-[var(--border-color)] h-[36px]">
              <button @click="dateMode = 'all'" :class="dateMode === 'all' ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'" class="px-3.5 h-full rounded-[var(--radius-sm)] text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap">All</button>
              <button @click="dateMode = 'today'" :class="dateMode === 'today' ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'" class="px-3.5 h-full rounded-[var(--radius-sm)] text-[0.78rem] font-medium transition-colors cursor-pointer whitespace-nowrap">Today</button>
            </div>

            <!-- Year Dropdown -->
            <div class="relative bg-[var(--bg-input)] rounded-[var(--radius-md)] border border-[var(--border-color)] flex items-center h-[36px]" :class="dateMode === 'today' ? 'opacity-40 pointer-events-none' : ''">
              <Calendar :size="13" class="ml-2.5 text-[var(--text-muted)] shrink-0" />
              <select v-model="selectedYear" class="appearance-none bg-transparent py-1 pr-7 pl-2 text-[0.78rem] font-medium text-[var(--text-primary)] cursor-pointer outline-none border-none h-full focus:shadow-none" :disabled="dateMode === 'today'">
                <option value="all">All Years</option>
                <option v-for="year in availableYears" :key="year" :value="year">{{ year }}</option>
              </select>
              <ChevronDown :size="13" class="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
            </div>

            <!-- Month Dropdown -->
            <div class="relative bg-[var(--bg-input)] rounded-[var(--radius-md)] border border-[var(--border-color)] flex items-center h-[36px]" :class="(dateMode === 'today' || selectedYear === 'all') ? 'opacity-40 pointer-events-none' : ''">
              <select v-model="selectedMonth" class="appearance-none bg-transparent py-1 pl-3 pr-7 text-[0.78rem] font-medium text-[var(--text-primary)] cursor-pointer outline-none border-none h-full min-w-[105px] focus:shadow-none" :disabled="dateMode === 'today' || selectedYear === 'all'">
                <option value="all">All Months</option>
                <option v-for="month in availableMonths" :key="month.value" :value="month.value">{{ month.label }}</option>
              </select>
              <ChevronDown :size="13" class="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
            </div>
          </div>
        </div>

        <!-- Clean Skeleton Loader -->
        <div v-if="borrowingsStore.loading && filteredBorrowings.length === 0" class="animate-pulse divide-y divide-[var(--border-color)]">
          <div v-for="i in 5" :key="'sk-'+i" class="px-5 py-4 flex items-center gap-4">
            <div class="w-9 h-9 rounded-full bg-[var(--bg-secondary)] shrink-0"></div>
            <div class="flex-1 space-y-2">
              <div class="h-3.5 bg-[var(--bg-secondary)] rounded w-1/4"></div>
              <div class="h-3 bg-[var(--bg-secondary)] rounded w-1/6"></div>
            </div>
            <div class="h-3.5 bg-[var(--bg-secondary)] rounded w-1/6"></div>
            <div class="h-6 bg-[var(--bg-secondary)] rounded w-20"></div>
          </div>
        </div>

        <!-- Crisp Classic Data Table -->
        <div v-else class="overflow-x-auto print:overflow-visible">
          <table class="w-full text-left border-collapse min-w-[920px] print-clean-table" style="font-family: 'Siemreap', sans-serif;">
            <thead>
              <tr class="bg-[var(--bg-secondary)]/80 border-b border-[var(--border-color)] text-[var(--text-muted)] text-[0.72rem] font-semibold uppercase tracking-[0.06em] print:bg-slate-100 print:text-black">
                <th class="px-5 py-3 whitespace-nowrap print:!text-[14px]">ឈ្មោះសិស្ស / និស្សិត</th>
                <th class="px-3 py-3 text-center whitespace-nowrap print:!text-[14px]">ភេទ</th>
                <th class="px-4 py-3 whitespace-nowrap print:!text-[14px]">ជំនាញ</th>
                <th class="px-4 py-3 whitespace-nowrap print:w-[32%] print:!text-[14px]">សៀវភៅដែលបានខ្ចី</th>
                <th class="px-4 py-3 whitespace-nowrap print:!text-[14px]">កាលបរិច្ឆេទ</th>
                <th class="px-4 py-3 text-center whitespace-nowrap print:!text-[14px]">ស្ថានភាព</th>
                <th class="px-5 py-3 text-right whitespace-nowrap print:hidden">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-color)] text-[var(--text-primary)]">
              <tr v-for="item in paginatedBorrowings" :key="item.id" class="hover:bg-[var(--bg-card-hover)] transition-colors duration-150 print:bg-transparent print:break-inside-avoid print:even:bg-slate-50" :class="{'print:hidden': item.status === 'rejected'}">
                <!-- Student -->
                <td class="px-5 py-3.5 align-middle print:align-top">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center font-semibold text-[0.82rem] text-[var(--accent-primary)] shrink-0 overflow-hidden print:hidden print-hide-avatar">
                      <img v-if="item.profile_photo" :src="item.profile_photo" class="w-full h-full object-cover" @error="$event.target.style.display='none'" />
                      <span v-else>{{ (item.user_name_khmer || item.user_name)?.charAt(0).toUpperCase() }}</span>
                    </div>
                    <div class="flex flex-col min-w-0">
                      <span class="font-semibold text-[0.88rem] text-[var(--text-primary)] whitespace-nowrap print:text-black print:!text-[14px]">{{ item.user_name_khmer || item.user_name }}</span>
                      <span class="text-[0.74rem] text-[var(--text-muted)] truncate max-w-[180px] print:hidden">{{ item.user_email }}</span>
                    </div>
                  </div>
                </td>

                <!-- Gender -->
                <td class="px-3 py-3.5 text-center whitespace-nowrap align-middle" style="font-family: 'Khmer OS Battambang', 'Siemreap', sans-serif;">
                  <span v-if="item.user_gender === 'M' || item.user_gender?.toUpperCase() === 'MALE' || item.user_gender === 'ប្រុស'" class="inline-block text-[0.72rem] font-medium text-[var(--info)] bg-[var(--info-bg)] border border-[var(--info)]/20 px-2 py-0.5 rounded-[var(--radius-sm)] print:!text-[13px]">ប្រុស</span>
                  <span v-else-if="item.user_gender === 'F' || item.user_gender?.toUpperCase() === 'FEMALE' || item.user_gender === 'ស្រី'" class="inline-block text-[0.72rem] font-medium text-[var(--danger)] bg-[var(--danger-bg)] border border-[var(--danger)]/20 px-2 py-0.5 rounded-[var(--radius-sm)] print:!text-[13px]">ស្រី</span>
                  <span v-else class="text-[0.72rem] text-[var(--text-muted)]">—</span>
                </td>

                <!-- Major -->
                <td class="px-4 py-3.5 align-middle">
                  <span class="text-[0.82rem] text-[var(--text-secondary)] leading-snug line-clamp-2 max-w-[140px] print:max-w-none print:text-black print:!text-[14px]">{{ item.user_major || '—' }}</span>
                </td>

                <!-- Book -->
                <td class="px-4 py-3.5 align-middle print:align-top">
                  <div class="flex flex-col max-w-[230px] print:max-w-none">
                    <span class="font-semibold text-[0.88rem] text-[var(--text-primary)] truncate print:whitespace-normal print:text-black print:!text-[14px]" :title="item.book_title">{{ item.book_title }}</span>
                    <span class="text-[0.74rem] text-[var(--accent-gold)] font-medium truncate mt-0.5 print:text-slate-500 print:whitespace-normal print:!text-[13px]">{{ item.book_author }}</span>
                  </div>
                </td>

                <!-- Dates -->
                <td class="px-4 py-3.5 align-middle whitespace-nowrap print:align-top">
                  <div class="flex flex-col gap-1 text-[0.78rem] tabular-nums">
                    <div class="flex items-center gap-2">
                      <span class="text-[var(--text-muted)] text-[0.72rem] w-11 shrink-0">ថ្ងៃខ្ចី៖</span>
                      <span class="font-medium text-[var(--text-primary)] print:text-black">{{ formatDate(item.borrow_date) }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-[var(--text-muted)] text-[0.72rem] w-11 shrink-0">ថ្ងៃសង៖</span>
                      <span class="font-medium" :class="isOverdue(item.due_date, item.status) ? 'text-[var(--danger)]' : 'text-[var(--text-secondary)]'">{{ formatDate(item.due_date) }}</span>
                    </div>
                    <div v-if="item.status === 'returned' && item.return_date" class="flex items-center gap-2">
                      <span class="text-[var(--text-muted)] text-[0.72rem] w-11 shrink-0">បានសង៖</span>
                      <span class="font-medium text-[var(--success)]">{{ formatDate(item.return_date) }}</span>
                    </div>
                  </div>
                </td>

                <!-- Status -->
                <td class="px-4 py-3.5 text-center align-middle whitespace-nowrap print:align-top">
                  <div class="inline-flex flex-col items-center gap-1">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] text-[0.73rem] font-semibold whitespace-nowrap border print:px-0 print:py-0 print:text-[12px] print:border-none print:!bg-transparent print:!text-black" :class="getStatusBadgeClass(item.status)">
                      <span class="w-1.5 h-1.5 rounded-full shrink-0 print:hidden" :class="getStatusDotClass(item.status)"></span>
                      {{ getStatusKhmer(item.status) }}
                    </span>
                    <span v-if="isOverdue(item.due_date, item.status)" class="text-[0.62rem] font-semibold text-[var(--danger)] uppercase tracking-wider whitespace-nowrap print:hidden">
                      Overdue · {{ getOverdueTimeText(item.due_date) }}
                    </span>
                  </div>
                </td>

                <!-- Actions -->
                <td class="px-5 py-3.5 text-right align-middle whitespace-nowrap print:hidden">
                  <div class="inline-flex items-center justify-end gap-1.5">
                    <button 
                      v-if="item.status === 'pending'"
                      @click="updateStatus(item.id, 'approved', item)" 
                      class="w-8 h-8 inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/25 hover:bg-[var(--success)] hover:text-white cursor-pointer"
                      :class="loadingActionId === item.id && loadingActionType === 'approved' ? 'opacity-60 cursor-not-allowed' : ''"
                      :disabled="loadingActionId === item.id"
                      title="Approve Request"
                    >
                      <Loader2 v-if="loadingActionId === item.id && loadingActionType === 'approved'" :size="14" class="animate-spin" />
                      <Check v-else :size="15" />
                    </button>

                    <button 
                      v-if="item.status === 'pending'"
                      @click="updateStatus(item.id, 'rejected', item)" 
                      class="w-8 h-8 inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors bg-[var(--danger-bg)] text-[var(--danger)] border border-[var(--danger)]/25 hover:bg-[var(--danger)] hover:text-white cursor-pointer"
                      :class="loadingActionId === item.id && loadingActionType === 'rejected' ? 'opacity-60 cursor-not-allowed' : ''"
                      :disabled="loadingActionId === item.id"
                      title="Reject Request"
                    >
                      <Loader2 v-if="loadingActionId === item.id && loadingActionType === 'rejected'" :size="14" class="animate-spin" />
                      <X v-else :size="15" />
                    </button>

                    <button 
                      v-if="item.status === 'approved'"
                      @click="updateStatus(item.id, 'returned', item)" 
                      class="classic-btn-secondary inline-flex items-center justify-center gap-1.5 px-3 h-8 text-[0.76rem] font-semibold whitespace-nowrap cursor-pointer"
                      :class="loadingActionId === item.id && loadingActionType === 'returned' ? 'opacity-60 cursor-not-allowed' : ''"
                      :disabled="loadingActionId === item.id"
                    >
                      <Loader2 v-if="loadingActionId === item.id && loadingActionType === 'returned'" :size="13" class="animate-spin" />
                      <RotateCcw v-else :size="13" /> 
                      <span>{{ loadingActionId === item.id && loadingActionType === 'returned' ? 'Saving...' : 'Mark Returned' }}</span>
                    </button>

                    <button 
                      v-if="item.status !== 'returned' && item.status !== 'rejected'"
                      @click="sendDueReminder(item)" 
                      class="w-8 h-8 inline-flex items-center justify-center rounded-[var(--radius-md)] transition-colors bg-transparent text-[var(--text-muted)] border border-[var(--border-color)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer"
                      :class="loadingActionId === item.id && loadingActionType === 'reminder' ? 'opacity-60 cursor-not-allowed' : ''"
                      :disabled="loadingActionId === item.id"
                      title="Send Due Date Reminder"
                    >
                      <Loader2 v-if="loadingActionId === item.id && loadingActionType === 'reminder'" :size="14" class="animate-spin" />
                      <BellRing v-else :size="14" /> 
                    </button>

                    <template v-if="item.status === 'returned' || item.status === 'rejected'">
                      <span class="text-[0.7rem] font-medium text-[var(--text-muted)] uppercase tracking-wider inline-flex items-center gap-1 mr-1">
                        <Check :size="13" /> Closed
                      </span>
                      <button 
                        @click="deleteRequest(item)" 
                        class="w-8 h-8 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] rounded-[var(--radius-md)] transition-colors bg-transparent border border-transparent hover:border-[var(--danger)]/20 cursor-pointer"
                        :disabled="loadingActionId === item.id"
                        title="Delete Record"
                      >
                        <Loader2 v-if="loadingActionId === item.id && loadingActionType === 'delete'" :size="14" class="animate-spin" />
                        <Trash2 v-else :size="14" />
                      </button>
                    </template>
                  </div>
                </td>
              </tr>
              
              <!-- Empty State -->
              <tr v-if="paginatedBorrowings.length === 0">
                <td colspan="7" class="px-6 py-20 text-center border-none bg-transparent">
                  <div class="flex flex-col items-center justify-center text-[var(--text-muted)] gap-3">
                    <ClipboardList :size="36" stroke-width="1.5" class="opacity-45" />
                    <p class="font-serif-classic font-bold text-[1.1rem] text-[var(--text-primary)]">No {{ activeFilter !== 'all' ? activeFilter : '' }} requests</p>
                    <p class="text-[0.86rem] max-w-sm mx-auto leading-relaxed">Your queue is clear. New borrowing requests will appear here.</p>
                    <button v-if="activeFilter !== 'all'" @click="activeFilter = 'all'" class="classic-btn-secondary mt-2 px-4 py-1.5 text-[0.82rem] cursor-pointer">View All Requests</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <!-- Print Summary Box -->
        <div class="hidden print:flex w-full justify-end mt-10 mb-4">
          <div class="flex flex-col min-w-[380px] border border-slate-300 rounded-lg overflow-hidden" style="font-family: 'Outfit', 'Kantumruy Pro', sans-serif; page-break-inside: avoid;">
            <div class="flex justify-between items-center w-full px-5 py-3 border-b border-slate-200 bg-white">
              <span class="text-slate-600 font-bold text-[12px]">សរុបសៀវភៅដែលបានសង (Returned)</span>
              <span class="text-[14px] font-extrabold text-slate-800">{{ printTotalReturned }}</span>
            </div>
            <div class="flex justify-between items-center w-full px-5 py-3 border-b border-slate-200 bg-white">
              <span class="text-slate-600 font-bold text-[12px]">សរុបសៀវភៅមិនទាន់សង (Not Returned)</span>
              <span class="text-[14px] font-extrabold text-slate-800">{{ printTotalNotReturned }}</span>
            </div>
            <div class="flex justify-between items-center w-full px-5 py-3.5 bg-slate-800 text-white" style="-webkit-print-color-adjust: exact; print-color-adjust: exact;">
              <span class="font-extrabold uppercase tracking-wide text-[13px]">សរុបសៀវភៅទាំងអស់ (Total Borrowed)</span>
              <span class="text-[16px] font-black">{{ printTotalBorrowed }}</span>
            </div>
          </div>
        </div>

        <!-- Print Footer / Signature Block (Hidden except when printing) -->
        <div class="hidden print:flex w-full justify-between mt-12 px-12 text-[16px] text-black print:text-black" style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">
          <div class="flex flex-col items-center justify-end">
            <div>អ្នកត្រួតពិនិត្យ</div>
          </div>
          <div class="flex flex-col items-center">
            <div class="mb-2">{{ currentLunarDate }}</div>
            <div class="mb-8">កំពង់ស្ពឺ {{ currentGregorianDate }}</div>
            <div>អ្នកធ្វើរបាយការណ៍</div>
          </div>
        </div>

        <!-- Pagination Nav Bar -->
        <div v-if="totalPages > 1" class="flex justify-between items-center px-5 py-3.5 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40 print:hidden">
          <div class="text-[0.8rem] text-[var(--text-muted)] tabular-nums">
            Showing <span class="font-semibold text-[var(--text-primary)]">{{ (currentPage - 1) * itemsPerPage + 1 }}</span> to <span class="font-semibold text-[var(--text-primary)]">{{ Math.min(currentPage * itemsPerPage, filteredBorrowings.length) }}</span> of <span class="font-semibold text-[var(--text-primary)]">{{ filteredBorrowings.length }}</span>
          </div>

          <div class="flex items-center gap-2">
            <button 
              @click="currentPage--" 
              :disabled="currentPage === 1" 
              class="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer hover:bg-[var(--bg-secondary)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft :size="15" />
            </button>

            <span class="text-[0.8rem] font-medium text-[var(--text-primary)] px-2.5 py-1 tabular-nums">
              {{ currentPage }} / {{ totalPages }}
            </span>

            <button 
              @click="currentPage++" 
              :disabled="currentPage >= totalPages" 
              class="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer hover:bg-[var(--bg-secondary)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight :size="15" />
            </button>
          </div>
        </div>
      </div>
    </main>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { toKhmerLunarDate } from 'khmer-chhankitek-calendar';
import { useBorrowingsStore } from '../../stores/borrowings';
import { useLocaleStore } from '../../stores/locale';
import { useToastStore } from '../../stores/toast';
import { useConfirmStore } from '../../stores/confirm';
import { sendPhoneAndDrawerNotification } from '../../services/notificationService';
import { Check, X, RotateCcw, BellRing, ClipboardList, Loader2, ChevronLeft, ChevronRight, Trash2, ChevronDown, Calendar, Printer, Search } from 'lucide-vue-next';

const borrowingsStore = useBorrowingsStore();
const localeStore = useLocaleStore();
const toastStore = useToastStore();
const confirmStore = useConfirmStore();
const activeFilter = ref('all');
const dateMode = ref('all');
const selectedYear = ref('all');
const selectedMonth = ref('all');
const searchQuery = ref('');

const currentDate = new Date();
const khmerDateInfo = toKhmerLunarDate(currentDate);
const currentLunarDate = computed(() => khmerDateInfo.lunarDateText.replace('ពុទ្ធសករាជ', 'ព.ស.'));
const currentGregorianDate = computed(() => khmerDateInfo.gregorianDateText);

const availableYears = computed(() => {
  const years = new Set();
  borrowingsStore.adminBorrowings.forEach(b => {
    if (b.borrow_date) years.add(b.borrow_date.substring(0, 4));
  });
  return Array.from(years).sort((a, b) => b - a);
});

const allMonthsMap = {
  '01': 'January', '02': 'February', '03': 'March', '04': 'April',
  '05': 'May', '06': 'June', '07': 'July', '08': 'August',
  '09': 'September', '10': 'October', '11': 'November', '12': 'December'
};

const availableMonths = computed(() => {
  if (selectedYear.value === 'all') return [];
  
  const monthsSet = new Set();
  borrowingsStore.adminBorrowings.forEach(b => {
    if (b.borrow_date && b.borrow_date.substring(0, 4) === selectedYear.value) {
      monthsSet.add(b.borrow_date.substring(5, 7));
    }
  });
  
  return Array.from(monthsSet).sort().map(m => ({
    value: m,
    label: allMonthsMap[m]
  }));
});

const printDateText = computed(() => {
  const monthMapKhmer = {
    '01': 'មករា', '02': 'កុម្ភៈ', '03': 'មីនា', '04': 'មេសា',
    '05': 'ឧសភា', '06': 'មិថុនា', '07': 'កក្កដា', '08': 'សីហា',
    '09': 'កញ្ញា', '10': 'តុលា', '11': 'វិច្ឆិកា', '12': 'ធ្នូ'
  };

  if (dateMode.value === 'today') {
    const today = new Date();
    const day = today.getDate();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `ថ្ងៃទី ${day} ខែ ${monthMapKhmer[month]} ឆ្នាំ ${year}`;
  } else if (dateMode.value === 'all') {
    if (selectedYear.value === 'all') {
      return 'ទាំងអស់';
    } else {
      let text = `ឆ្នាំ ${selectedYear.value}`;
      if (selectedMonth.value !== 'all') {
        text += ` ខែ ${monthMapKhmer[selectedMonth.value]}`;
      }
      return text;
    }
  }
  return 'ទាំងអស់';
});

onMounted(() => {
  borrowingsStore.fetchAdminBorrowings();
});

const filteredBorrowings = computed(() => {
  let result = borrowingsStore.adminBorrowings;

  // 0. Search Filter
  if (searchQuery.value && searchQuery.value.trim() !== '') {
    const q = searchQuery.value.toLowerCase().trim();
    result = result.filter(b => {
      const nameMatch = b.user_name ? String(b.user_name).toLowerCase().includes(q) : false;
      const emailMatch = b.user_email ? String(b.user_email).toLowerCase().includes(q) : false;
      const titleMatch = b.book_title ? String(b.book_title).toLowerCase().includes(q) : false;
      return nameMatch || emailMatch || titleMatch;
    });
  }
  
  // 1. Status Filter
  if (activeFilter.value !== 'all') {
    result = result.filter(b => b.status === activeFilter.value);
  }
  
  // 2. Date Filter
  if (dateMode.value === 'today') {
    const now = new Date();
    // Use local timezone to prevent UTC day shift bugs
    const today = new Date(now.getTime() - (now.getTimezoneOffset() * 60000));
    const todayStr = today.toISOString().split('T')[0];

    result = result.filter(b => {
      if (!b.borrow_date) return false;
      const bDate = b.borrow_date.substring(0, 10);
      return bDate === todayStr;
    });
  } else {
    if (selectedYear.value !== 'all') {
      result = result.filter(b => b.borrow_date && b.borrow_date.substring(0, 4) === selectedYear.value);
      if (selectedMonth.value !== 'all') {
        result = result.filter(b => b.borrow_date && b.borrow_date.substring(5, 7) === selectedMonth.value);
      }
    }
  }
  
  return result;
});

const currentPage = ref(1);
const itemsPerPage = ref(10);

function printTable() {
  const originalLimit = itemsPerPage.value;
  itemsPerPage.value = 9999;
  // Wait for the DOM to render all rows before opening print dialog
  setTimeout(() => {
    window.print();
    itemsPerPage.value = originalLimit;
  }, 300);
}

watch(dateMode, (newMode) => {
  if (newMode === 'today') {
    selectedYear.value = 'all';
    selectedMonth.value = 'all';
  }
  currentPage.value = 1;
});

watch([selectedYear, selectedMonth, activeFilter, searchQuery], () => {
  if (selectedYear.value === 'all') {
    selectedMonth.value = 'all';
  }
  currentPage.value = 1;
});

const totalPages = computed(() => Math.ceil(filteredBorrowings.value.length / itemsPerPage.value) || 1);

const paginatedBorrowings = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return filteredBorrowings.value.slice(start, start + itemsPerPage.value);
});

const printTotalReturned = computed(() => paginatedBorrowings.value.filter(b => b.status === 'returned').length);
const printTotalNotReturned = computed(() => paginatedBorrowings.value.filter(b => b.status === 'approved' || b.status === 'pending').length);
const printTotalBorrowed = computed(() => paginatedBorrowings.value.filter(b => b.status !== 'rejected').length);

const pendingCount = computed(() => {
  return borrowingsStore.adminBorrowings.filter(b => b.status === 'pending').length;
});

const loadingActionId = ref(null);
const loadingActionType = ref(null);

async function updateStatus(id, newStatus, item) {
  if (loadingActionId.value) return;
  loadingActionId.value = id;
  loadingActionType.value = newStatus;

  try {
    await borrowingsStore.updateBorrowStatus(id, newStatus);
    
    // Show toast immediately for fast UX feedback!
    if (newStatus === 'approved' && item) {
      sendPhoneAndDrawerNotification({
        title: 'Borrow Request Approved! 📚',
        message: `Your borrowing request for "${item.book_title}" has been approved! Please pick up your copy at DUC Library.`,
        type: 'system',
        target_user_id: item.user_id
      });
      toastStore.showSuccess(`Approved & notified student phone! 📱`, `Request Approved`);
    } else if (newStatus === 'returned' && item) {
      toastStore.showSuccess(`Marked "${item.book_title}" as returned!`, `Book Returned`);
    } else if (newStatus === 'rejected' && item) {
      toastStore.showSuccess(`Request for "${item.book_title}" was rejected.`, `Request Rejected`);
    }

    // Now reload the table and dashboard stats concurrently
    await Promise.all([
      borrowingsStore.fetchAdminBorrowings(),
      borrowingsStore.fetchAdminDashboardStats()
    ]);
  } catch (err) {
    toastStore.show(err.message || 'Failed to update request status.', { type: 'error', title: 'Error' });
  } finally {
    loadingActionId.value = null;
    loadingActionType.value = null;
  }
}

async function sendDueReminder(item) {
  if (loadingActionId.value) return;
  loadingActionId.value = item.id;
  loadingActionType.value = 'reminder';

  try {
    sendPhoneAndDrawerNotification({
      title: 'Due Date Return Reminder ⏰',
      message: `Reminder for ${item.user_name}: The book "${item.book_title}" is due for return to the DUC Library resource center.`,
      type: 'system',
      target_user_id: item.user_id
    });
    toastStore.showSuccess(`Sent due date reminder notification to ${item.user_name}! 📱`, `Reminder Sent`);
  } catch (err) {
    toastStore.show('Failed to send reminder notification.', { type: 'error', title: 'Error' });
  } finally {
    loadingActionId.value = null;
    loadingActionType.value = null;
  }
}

async function deleteRequest(item) {
  if (loadingActionId.value) return;
  
  const bookTitle = item.book_title;
  const userName = item.user_name;

  const confirmed = await confirmStore.showConfirm({
    title: 'Delete Record',
    message: `Are you sure you want to delete the record for "${bookTitle}" requested by ${userName}? This action cannot be undone.`,
    confirmText: 'Delete',
    type: 'danger'
  });

  if (!confirmed) return;
  
  loadingActionId.value = item.id;
  loadingActionType.value = 'delete';

  try {
    await borrowingsStore.deleteBorrowing(item.id);
    toastStore.showSuccess(`Deleted record for "${bookTitle}"`, `Record Deleted`);
  } catch (err) {
    toastStore.show(err.message || 'Failed to delete request.', { type: 'error', title: 'Error' });
  } finally {
    loadingActionId.value = null;
    loadingActionType.value = null;
  }
}

function formatDate(dateStr) {
  if (!dateStr || String(dateStr).trim() === '' || dateStr === 'null' || dateStr === 'undefined') return 'TBD';
  
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return 'TBD';

  // Jan 1, 1970 is the Unix Epoch. This happens when an empty date or '0' is parsed by the backend database
  if (d.getFullYear() <= 1970) return 'TBD';

  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

const getStatusKhmer = (status) => {
  const map = {
    'pending': 'កំពុងរង់ចាំ',
    'approved': 'បានអនុម័ត',
    'returned': 'បានសង',
    'rejected': 'បានបដិសេធ'
  };
  return map[status] || status.toUpperCase();
};

function isOverdue(dueDate, status) {
  if (status !== 'approved' || !dueDate) return false;
  
  const d = new Date(dueDate);
  if (isNaN(d.getTime()) || d.getFullYear() <= 1970) return false;
  
  return d < new Date();
}

function getOverdueTimeText(dueDate) {
  if (!dueDate) return '';
  const d = new Date(dueDate);
  const now = new Date();
  if (d >= now) return '';
  
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffDays > 0) return `${diffDays} Day${diffDays > 1 ? 's' : ''}`;
  if (diffHours > 0) return `${diffHours} Hr${diffHours > 1 ? 's' : ''}`;
  if (diffMins > 0) return `${diffMins} Min${diffMins > 1 ? 's' : ''}`;
  return 'Just now';
}

function getStatusBadgeClass(status) {
  const map = {
    pending: 'bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning)]/25',
    approved: 'bg-[var(--info-bg)] text-[var(--info)] border-[var(--info)]/25',
    returned: 'bg-[var(--success-bg)] text-[var(--success)] border-[var(--success)]/25',
    rejected: 'bg-[var(--danger-bg)] text-[var(--danger)] border-[var(--danger)]/25'
  };
  return map[status] || 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)]';
}

function getStatusDotClass(status) {
  const map = {
    pending: 'bg-[var(--warning)]',
    approved: 'bg-[var(--info)]',
    returned: 'bg-[var(--success)]',
    rejected: 'bg-[var(--danger)]'
  };
  return map[status] || 'bg-[var(--text-muted)]';
}
</script>

<style scoped>
table {
  border-collapse: collapse;
}

@media print {
  @page {
    margin: 15mm;
    @bottom-right {
      content: "ទំព័រទី " counter(page) " នៃ " counter(pages);
      font-family: 'Siemreap', sans-serif !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      color: var(--accent-primary-hover) !important;
    }
  }
  
  table {
    border-spacing: 0 !important;
  }
  
  .print-clean-table {
    min-width: 0 !important;
    width: 100% !important;
    border-collapse: collapse !important;
    margin-top: 15px;
    border: 1px solid #cbd5e1 !important;
    border-radius: 6px !important;
    overflow: hidden;
  }
  
  .print-clean-table th,
  .print-clean-table td {
    border: 1px solid #cbd5e1 !important;
    padding: 10px 14px !important;
    color: #000000 !important;
    vertical-align: middle !important;
    font-family: 'Kantumruy Pro', 'Siemreap', sans-serif !important;
  }
  
  .print-clean-table td * {
    color: #000000 !important;
  }
  
  .print-clean-table th {
    background-color: #0f172a !important;
    color: #ffffff !important;
    font-weight: 700 !important;
    font-size: 12px !important;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  
  .print-clean-table tr {
    page-break-inside: avoid !important;
  }
  
  .print-clean-table tr:nth-child(even) {
    background-color: transparent !important;
  }
  
  .print-hide-avatar {
    display: none !important;
  }
}
</style>
