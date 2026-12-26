<template>
<main class="flex-1 min-w-0 py-7 px-8 pb-16 max-[900px]:px-4 max-w-none print:w-full print:p-0 print:m-0 print:block">
      <!-- Clean Classic Header -->
      <header class="mb-7 pb-5 border-b border-[var(--border-color)] flex items-end justify-between gap-4 flex-wrap print:hidden">
        <div>
          <span class="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)] block mb-1">Attendance Log</span>
          <h1 class="font-serif-classic text-[1.9rem] font-bold tracking-tight text-[var(--text-primary)] leading-tight">Check-Ins Management</h1>
          <p class="text-[0.9rem] text-[var(--text-secondary)] mt-1">View and monitor library check-ins from students and members.</p>
        </div>
        <button @click="printReport" class="classic-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-[0.83rem] whitespace-nowrap cursor-pointer">
          <Printer :size="15" />
          <span>Print PDF</span>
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
              <span class="text-[17px]" style="font-family: 'Moul', serif;">របាយការណ៍សិស្សចូលក្នុងបណ្ណាល័យ</span>
              <span class="text-[16px] mt-3 font-bold" style="font-family: 'Siemreap', sans-serif;">កាលបរិច្ឆេទ ៖ {{ reportDateText }}</span>
            </div>
          </div>
          
          <!-- Right: Spacer for balance -->
          <div class="w-[250px]"></div>
        </div>
      </div>

      <div class="bg-[var(--bg-card)] border border-[var(--border-color)] shadow-[var(--shadow-subtle)] rounded-[var(--radius-lg)] overflow-hidden flex flex-col print:mt-0 print:border-none print:shadow-none print:rounded-none print:block print:overflow-visible">
        <!-- Clean Filter Toolbar -->
        <div class="px-5 py-3.5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 flex items-center justify-between gap-3 flex-wrap print:hidden">
          <div class="flex flex-wrap items-center gap-2.5">
            <!-- All / Today Toggle -->
            <div class="flex items-center bg-[var(--bg-input)] rounded-[var(--radius-md)] p-0.5 border border-[var(--border-color)] h-[36px]">
              <button 
                v-for="filter in ['all', 'today']" 
                :key="filter"
                @click="activeFilter = filter"
                class="px-3.5 h-full rounded-[var(--radius-sm)] text-[0.78rem] font-medium capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                :class="activeFilter === filter ? 'classic-btn-primary' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent'"
              >
                {{ filter }}
              </button>
            </div>
            
            <!-- Custom Dropdowns -->
            <div class="flex items-center gap-2">
              <!-- Full screen overlay for click-outside -->
              <div v-if="yearDropdownOpen || monthDropdownOpen" @click="yearDropdownOpen = false; monthDropdownOpen = false" class="fixed inset-0 z-40"></div>

              <!-- Year Custom Dropdown -->
              <div class="relative z-50">
                <div @click="yearDropdownOpen = !yearDropdownOpen" class="flex items-center justify-between bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-primary)] text-[0.78rem] font-medium rounded-[var(--radius-md)] px-3 h-[36px] cursor-pointer hover:border-[var(--border-strong)] transition-colors min-w-[125px]" :class="{'border-[var(--accent-primary)]': yearDropdownOpen}">
                  <div class="flex items-center gap-2">
                    <CalendarDays :size="13" class="text-[var(--text-muted)]" />
                    <span>{{ selectedYear || 'All Years' }}</span>
                  </div>
                  <ChevronDown :size="13" class="text-[var(--text-muted)] transition-transform duration-200 ml-2" :class="{'rotate-180': yearDropdownOpen}" />
                </div>
                
                <!-- Dropdown Menu -->
                <transition enter-active-class="transition duration-150 ease-out" enter-from-class="transform scale-98 opacity-0" enter-to-class="transform scale-100 opacity-100" leave-active-class="transition duration-100 ease-in" leave-from-class="transform scale-100 opacity-100" leave-to-class="transform scale-98 opacity-0">
                  <div v-if="yearDropdownOpen" class="absolute top-[calc(100%+6px)] left-0 w-full min-w-[140px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-md)] shadow-[var(--shadow-panel)] py-1 overflow-hidden origin-top">
                    <div @click="selectYear(''); yearDropdownOpen = false" class="px-3.5 py-2 text-[0.8rem] text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors">All Years</div>
                    <div v-for="year in availableYears" :key="year" @click="selectYear(year); yearDropdownOpen = false" class="px-3.5 py-2 text-[0.8rem] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors" :class="{'text-[var(--accent-primary)] bg-[var(--nav-active-bg)]': selectedYear === year}">
                      {{ year }}
                    </div>
                  </div>
                </transition>
              </div>

              <!-- Month Custom Dropdown -->
              <div class="relative z-50">
                <div @click="selectedYear ? monthDropdownOpen = !monthDropdownOpen : null" class="flex items-center justify-between bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-primary)] text-[0.78rem] font-medium rounded-[var(--radius-md)] px-3 h-[36px] transition-colors min-w-[125px]" :class="[!selectedYear ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer hover:border-[var(--border-strong)]', monthDropdownOpen ? 'border-[var(--accent-primary)]' : '']">
                  <span>{{ getMonthLabel(selectedMonth) || 'All Months' }}</span>
                  <ChevronDown :size="13" class="text-[var(--text-muted)] transition-transform duration-200 ml-2" :class="{'rotate-180': monthDropdownOpen}" />
                </div>
                
                <!-- Dropdown Menu -->
                <transition enter-active-class="transition duration-150 ease-out" enter-from-class="transform scale-98 opacity-0" enter-to-class="transform scale-100 opacity-100" leave-active-class="transition duration-100 ease-in" leave-from-class="transform scale-100 opacity-100" leave-to-class="transform scale-98 opacity-0">
                  <div v-if="monthDropdownOpen" class="absolute top-[calc(100%+6px)] left-0 w-full min-w-[140px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-md)] shadow-[var(--shadow-panel)] py-1 overflow-hidden origin-top">
                    <div @click="selectMonth(''); monthDropdownOpen = false" class="px-3.5 py-2 text-[0.8rem] text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors">All Months</div>
                    <div v-for="month in availableMonths" :key="month.value" @click="selectMonth(month.value); monthDropdownOpen = false" class="px-3.5 py-2 text-[0.8rem] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors" :class="{'text-[var(--accent-primary)] bg-[var(--nav-active-bg)]': selectedMonth === month.value}">
                      {{ month.label }}
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>
          
          <div class="text-[0.8rem] text-[var(--text-muted)] tabular-nums">
            Showing <span class="font-semibold text-[var(--text-primary)]">{{ filteredCheckins.length }}</span> check-ins
          </div>
        </div>

        <!-- Clean Skeleton Loader -->
        <div v-if="loading && checkins.length === 0" class="animate-pulse divide-y divide-[var(--border-color)]">
          <div v-for="i in 5" :key="'sk-'+i" class="px-5 py-3.5 flex items-center gap-4">
            <div class="w-9 h-9 rounded-full bg-[var(--bg-secondary)] shrink-0"></div>
            <div class="flex-1 space-y-2">
              <div class="h-3.5 bg-[var(--bg-secondary)] rounded w-1/4"></div>
              <div class="h-3 bg-[var(--bg-secondary)] rounded w-1/6"></div>
            </div>
            <div class="h-3.5 bg-[var(--bg-secondary)] rounded w-20"></div>
            <div class="h-6 bg-[var(--bg-secondary)] rounded w-20"></div>
          </div>
        </div>

        <div v-else class="overflow-x-auto print:overflow-visible">
          <table class="w-full text-left border-collapse min-w-[900px] print:min-w-0 print-clean-table" style="font-family: 'Siemreap', sans-serif;">
            <thead>
              <tr class="bg-[var(--bg-secondary)]/80 border-b border-[var(--border-color)] text-[var(--text-muted)] text-[0.72rem] font-semibold uppercase tracking-[0.06em]">
                <th class="px-5 py-3 whitespace-nowrap print:!text-[14px]">ឈ្មោះសិស្ស / សមាជិក</th>
                <th class="px-3 py-3 text-center whitespace-nowrap print:!text-[14px]">ភេទ</th>
                <th class="px-4 py-3 whitespace-nowrap print:!text-[14px]">ជំនាញ</th>
                <th class="px-4 py-3 whitespace-nowrap print:!text-[14px]">ថ្នាក់</th>
                <th class="px-4 py-3 whitespace-nowrap print:hidden">កាលបរិច្ឆេទ និង ម៉ោង</th>
                <th @click="toggleSort" class="px-4 py-3 text-center whitespace-nowrap cursor-pointer hover:text-[var(--text-primary)] transition-colors select-none group print:!text-[14px]">
                  <div class="inline-flex items-center justify-center gap-1.5">
                    <span>ចំនួនចូលសរុប</span>
                    <span class="opacity-50 group-hover:opacity-100 transition-opacity print:hidden">
                      <ChevronUp v-if="sortCheckinsBy === 'total_asc'" :size="13" class="text-[var(--accent-primary)]" />
                      <ChevronDown v-else-if="sortCheckinsBy === 'total_desc'" :size="13" class="text-[var(--accent-primary)]" />
                      <ArrowDownUp v-else :size="13" />
                    </span>
                  </div>
                </th>
                <th class="px-4 py-3 text-center whitespace-nowrap print:hidden">ស្ថានភាព</th>
                <th class="px-5 py-3 text-right whitespace-nowrap print:hidden">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-color)]">
              <tr v-for="item in (isPrinting ? filteredCheckins : paginatedCheckins)" :key="item.unique_key" class="hover:bg-[var(--bg-card-hover)] transition-colors duration-150 print:break-inside-avoid">
                <td class="px-5 py-3.5 align-middle">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] overflow-hidden flex items-center justify-center font-semibold text-[0.82rem] text-[var(--accent-primary)] shrink-0 print:hidden">
                      <img v-if="item.user_photo" :src="item.user_photo" class="w-full h-full object-cover" @error="$event.target.style.display='none'" />
                      <span v-else>{{ (item.user_name_khmer || item.user_name)?.charAt(0).toUpperCase() }}</span>
                    </div>
                    <div class="flex flex-col min-w-0">
                      <span class="font-semibold text-[0.88rem] text-[var(--text-primary)] whitespace-nowrap">{{ item.user_name_khmer || item.user_name }}</span>
                      <span class="text-[0.74rem] text-[var(--text-muted)] truncate max-w-[190px] print:hidden">{{ item.user_email }}</span>
                    </div>
                  </div>
                </td>
                <td class="px-3 py-3.5 text-center whitespace-nowrap align-middle">
                  <span v-if="item.user_gender === 'M' || item.user_gender === 'Male' || item.user_gender === 'ប្រុស'" class="inline-block text-[0.72rem] font-medium text-[var(--info)] bg-[var(--info-bg)] border border-[var(--info)]/20 px-2 py-0.5 rounded-[var(--radius-sm)] print:text-[0.95rem]">ប្រុស</span>
                  <span v-else-if="item.user_gender === 'F' || item.user_gender === 'Female' || item.user_gender === 'ស្រី'" class="inline-block text-[0.72rem] font-medium text-[var(--danger)] bg-[var(--danger-bg)] border border-[var(--danger)]/20 px-2 py-0.5 rounded-[var(--radius-sm)] print:text-[0.95rem]">ស្រី</span>
                  <span v-else class="text-[0.75rem] text-[var(--text-muted)] print:text-[0.95rem]">—</span>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap align-middle">
                  <span v-if="item.user_major" class="text-[0.74rem] font-medium text-[var(--text-secondary)] bg-[var(--bg-secondary)] border border-[var(--border-color)] px-2 py-0.5 rounded-[var(--radius-sm)] print:text-[0.95rem]">{{ item.user_major }}</span>
                  <span v-else class="text-[0.75rem] text-[var(--text-muted)] print:text-[0.95rem]">—</span>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap align-middle">
                  <span v-if="item.user_class" class="text-[0.72rem] font-semibold text-[var(--text-primary)] px-2 py-0.5 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-[var(--radius-sm)] uppercase print:text-[0.95rem]">{{ item.user_class }}</span>
                  <span v-else class="text-[0.75rem] text-[var(--text-muted)] print:text-[0.95rem]">—</span>
                </td>
                <td class="px-4 py-3.5 whitespace-nowrap align-middle print:hidden">
                  <div class="flex flex-col gap-0.5 text-[0.8rem] tabular-nums">
                    <span class="font-medium text-[var(--text-primary)]">{{ formatDate(item.checkin_time) }}</span>
                    <span class="text-[0.72rem] text-[var(--text-muted)]">{{ formatTime(item.checkin_time) }}</span>
                  </div>
                </td>
                <td class="px-4 py-3.5 text-center align-middle">
                  <span class="inline-flex items-center justify-center min-w-[26px] h-6 px-2 rounded-[var(--radius-sm)] font-semibold text-[0.76rem] tabular-nums bg-[var(--bg-secondary)] text-[var(--text-primary)] border border-[var(--border-color)] print:text-[0.95rem]">
                    {{ item.total_checkins }}
                  </span>
                </td>
                <td class="px-4 py-3.5 text-center align-middle whitespace-nowrap print:hidden">
                  <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-[var(--radius-sm)] text-[0.7rem] font-semibold uppercase tracking-[0.05em] bg-[var(--success-bg)] text-[var(--success)] border border-[var(--success)]/25">
                    <span class="w-1.5 h-1.5 rounded-full bg-[var(--success)]"></span>
                    {{ item.status === 'success' ? 'Successful' : (item.status || 'Successful') }}
                  </span>
                </td>
                <td class="px-5 py-3.5 text-right align-middle print:hidden">
                  <button 
                    @click="deleteCheckin(item)" 
                    class="w-8 h-8 inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-bg)] rounded-[var(--radius-md)] transition-colors bg-transparent border border-transparent hover:border-[var(--danger)]/20 cursor-pointer"
                    :class="deletingId === (item.unique_key || item.id) ? 'opacity-60 cursor-not-allowed' : ''"
                    :disabled="deletingId === (item.unique_key || item.id)"
                    title="Delete Record"
                  >
                    <Loader2 v-if="deletingId === (item.unique_key || item.id)" :size="14" class="animate-spin" />
                    <Trash2 v-else :size="14" />
                  </button>
                </td>
              </tr>
              
              <!-- Empty State -->
              <tr v-if="paginatedCheckins.length === 0 && !loading">
                <td colspan="8" class="px-6 py-16 text-center">
                  <div class="flex flex-col items-center justify-center text-[var(--text-muted)] gap-2.5">
                    <MapPin :size="34" stroke-width="1.5" class="opacity-45" />
                    <p class="font-serif-classic font-bold text-[1.1rem] text-[var(--text-primary)]">No check-ins found</p>
                    <p class="text-[0.86rem] max-w-sm mx-auto leading-relaxed">There are no check-in records matching your current filter.</p>
                    <button v-if="activeFilter !== 'all'" @click="activeFilter = 'all'" class="classic-btn-secondary mt-2 px-4 py-1.5 text-[0.82rem] cursor-pointer">View All Check-Ins</button>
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
              <span class="text-slate-600 font-bold text-[12px]">សរុបសិស្សដែលបានចូល (Total Users)</span>
              <span class="text-[14px] font-extrabold text-slate-800">{{ filteredCheckins.length }}</span>
            </div>
            <div class="flex justify-between items-center w-full px-5 py-3.5 bg-slate-800 text-white" style="-webkit-print-color-adjust: exact; print-color-adjust: exact;">
              <span class="font-extrabold uppercase tracking-wide text-[13px]">សរុបការចូលទាំងអស់ (Total Check-Ins)</span>
              <span class="text-[16px] font-black">{{ printTotalCheckins }}</span>
            </div>
          </div>
        </div>

        <!-- Print Footer / Signature Block (Hidden except when printing) -->
        <div class="hidden print:flex w-full justify-between mt-12 px-12 text-[16px] text-black print:text-black" style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">
          <div class="flex flex-col items-center justify-end">
            <div style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">អ្នកត្រួតពិនិត្យ</div>
          </div>
          <div class="flex flex-col items-center">
            <div class="mb-2" style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">{{ currentLunarDate }}</div>
            <div class="mb-8" style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">កំពង់ស្ពឺ {{ currentGregorianDate }}</div>
            <div style="font-family: 'Siemreap', sans-serif; page-break-inside: avoid;">អ្នកធ្វើរបាយការណ៍</div>
          </div>
        </div>

        <!-- Pagination Nav Bar -->
        <div v-if="totalPages > 1" class="flex justify-between items-center px-5 py-3.5 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/40 print:hidden">
          <div class="text-[0.8rem] text-[var(--text-muted)] tabular-nums">
            Showing <span class="font-semibold text-[var(--text-primary)]">{{ (currentPage - 1) * itemsPerPage + 1 }}</span> to <span class="font-semibold text-[var(--text-primary)]">{{ Math.min(currentPage * itemsPerPage, filteredCheckins.length) }}</span> of <span class="font-semibold text-[var(--text-primary)]">{{ filteredCheckins.length }}</span> check-ins
          </div>

          <div class="flex items-center gap-1.5">
            <button 
              @click="currentPage--" 
              :disabled="currentPage === 1" 
              class="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center transition-colors cursor-pointer hover:bg-[var(--bg-secondary)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft :size="15" />
            </button>

            <!-- Smart Page Numbers -->
            <button
              v-for="page in visiblePages"
              :key="page"
              @click="currentPage = page"
              class="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center text-[0.8rem] font-medium transition-colors cursor-pointer tabular-nums"
              :class="currentPage === page ? 'classic-btn-primary' : 'bg-transparent text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'"
            >
              {{ page }}
            </button>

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

<style scoped>
@media print {
  @page {
    size: A4 portrait;
    margin: 15mm 15mm;
    @bottom-right {
      content: "ទំព័រទី " counter(page) " នៃ " counter(pages);
      font-family: 'Siemreap', sans-serif !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      color: var(--accent-primary-hover) !important;
    }
  }

  body { 
    background: white !important; 
    color: black !important;
    font-family: 'Kantumruy Pro', 'Outfit', sans-serif !important; 
  }
  
  .bg-\[var\(--bg-card\)\] { background: transparent !important; box-shadow: none !important; border: none !important; }
  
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
    font-family: 'Siemreap', sans-serif !important;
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
}
</style>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { toKhmerLunarDate } from 'khmer-chhankitek-calendar';
import { useAuthStore } from '../../stores/auth';
import { useToastStore } from '../../stores/toast';
import { useConfirmStore } from '../../stores/confirm';
import { MapPin, ChevronLeft, ChevronRight, CalendarDays, ChevronDown, ChevronUp, Printer, ArrowDownUp, Trash2, Loader2 } from 'lucide-vue-next';

const authStore = useAuthStore();
const toastStore = useToastStore();
const confirmStore = useConfirmStore();

const deletingId = ref(null);

const checkins = ref([]);
const loading = ref(false);
const activeFilter = ref('all');

const currentDate = new Date();
const khmerDateInfo = toKhmerLunarDate(currentDate);
const currentLunarDate = computed(() => khmerDateInfo.lunarDateText.replace('ពុទ្ធសករាជ', 'ព.ស.'));
const currentGregorianDate = computed(() => khmerDateInfo.gregorianDateText);

const selectedYear = ref('');
const selectedMonth = ref('');

const yearDropdownOpen = ref(false);
const monthDropdownOpen = ref(false);
const sortCheckinsBy = ref('time_desc');

function toggleSort() {
  if (sortCheckinsBy.value === 'time_desc') sortCheckinsBy.value = 'total_desc';
  else if (sortCheckinsBy.value === 'total_desc') sortCheckinsBy.value = 'total_asc';
  else sortCheckinsBy.value = 'time_desc';
}

const selectYear = (year) => {
  selectedYear.value = year;
};

const selectMonth = (month) => {
  selectedMonth.value = month;
};

const isPrinting = ref(false);

const printReport = async () => {
  isPrinting.value = true;
  await nextTick();
  setTimeout(() => {
    window.print();
    isPrinting.value = false;
  }, 150);
};

const getMonthLabel = (val) => {
  if (val === '') return '';
  const match = availableMonths.value.find(m => m.value === val);
  return match ? match.label : '';
};

const khmerMonths = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
const toKhmerNumeral = (num) => String(num).split('').map(d => ['០','១','២','៣','៤','៥','៦','៧','៨','៩'][d] || d).join('');

const reportDateText = computed(() => {
  if (activeFilter.value === 'all') {
    return 'ទាំងអស់';
  } else if (activeFilter.value === 'today') {
    const d = new Date();
    return `ថ្ងៃទី ${toKhmerNumeral(d.getDate())} ខែ${khmerMonths[d.getMonth()]} ឆ្នាំ${toKhmerNumeral(d.getFullYear())}`;
  } else if (activeFilter.value === 'custom') {
    if (selectedYear.value && selectedMonth.value !== '') {
      return `ខែ${khmerMonths[selectedMonth.value]} ឆ្នាំ${toKhmerNumeral(selectedYear.value)}`;
    } else if (selectedYear.value) {
      return `ឆ្នាំ${toKhmerNumeral(selectedYear.value)}`;
    }
  }
  return '';
});

const currentPage = ref(1);
const itemsPerPage = ref(10);

const handleRefresh = () => {
  fetchCheckins();
};

onMounted(() => {
  fetchCheckins();
  window.addEventListener('refresh-admin-checkins', handleRefresh);
});

onUnmounted(() => {
  window.removeEventListener('refresh-admin-checkins', handleRefresh);
});

async function fetchCheckins() {
  if (checkins.value.length === 0) {
    try {
      const cached = localStorage.getItem('library_admin_checkins_cache');
      if (cached) checkins.value = JSON.parse(cached);
    } catch (e) {
      console.warn('Failed to parse cached checkins', e);
    }
  }

  if (checkins.value.length === 0) {
    loading.value = true;
  }

  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/admin/checkins`, {
      headers: {
        Authorization: `Bearer ${authStore.token}`
      }
    });
    
    if (!res.ok) {
      throw new Error('Failed to fetch check-ins');
    }
    
    const data = await res.json();
    checkins.value = data;
    localStorage.setItem('library_admin_checkins_cache', JSON.stringify(data));
  } catch (err) {
    if (checkins.value.length === 0) {
      toastStore.show(err.message, { type: 'error', title: 'Error' });
    }
  } finally {
    loading.value = false;
  }
}

const availableYears = computed(() => {
  const years = new Set(checkins.value.map(c => new Date(c.checkin_time).getFullYear()));
  return Array.from(years).filter(y => !isNaN(y)).sort((a, b) => b - a);
});

const availableMonths = computed(() => {
  if (!selectedYear.value) return [];
  const checkinsInYear = checkins.value.filter(c => new Date(c.checkin_time).getFullYear() == selectedYear.value);
  const months = new Set(checkinsInYear.map(c => new Date(c.checkin_time).getMonth()));
  return Array.from(months).filter(m => !isNaN(m)).sort((a, b) => a - b).map(m => ({
    value: m,
    label: new Date(2000, m, 1).toLocaleString('default', { month: 'long' })
  }));
});

watch(selectedYear, (newVal) => {
  selectedMonth.value = '';
  if (newVal) {
    activeFilter.value = 'custom';
  } else if (activeFilter.value === 'custom') {
    activeFilter.value = 'all';
  }
});

watch(selectedMonth, (newVal) => {
  if (newVal !== '') {
    activeFilter.value = 'custom';
  }
});

watch(activeFilter, (newVal) => {
  currentPage.value = 1;
  if (newVal !== 'custom') {
    selectedYear.value = '';
    selectedMonth.value = '';
  }
});

const filteredCheckins = computed(() => {
  let list = checkins.value;
  
  if (activeFilter.value === 'today') {
    const todayStr = new Date().toISOString().split('T')[0];
    list = list.filter(c => c.checkin_time && c.checkin_time.startsWith(todayStr));
  } else if (activeFilter.value === 'custom') {
    list = list.filter(c => {
      if (!c.checkin_time) return false;
      const d = new Date(c.checkin_time);
      if (isNaN(d.getTime())) return false;
      
      const yearMatch = selectedYear.value ? d.getFullYear() == selectedYear.value : true;
      const monthMatch = selectedMonth.value !== '' ? d.getMonth() == selectedMonth.value : true;
      
      return yearMatch && monthMatch;
    });
  }
  
  // Group by unique user reliably
  const grouped = {};
  for (const c of list) {
    const key = (c.user_email && c.user_email !== 'N/A') ? c.user_email 
              : (c.user_name && c.user_name !== 'Unknown') ? c.user_name 
              : c._id ? c._id 
              : c.id ? c.id 
              : 'Unknown_User_Group';
              
    const cId = c.id || c._id;
    if (!grouped[key]) {
      grouped[key] = { 
        ...c, 
        total_checkins: 1, 
        unique_key: key,
        checkin_ids: cId ? [String(cId)] : []
      };
    } else {
      if (cId && !grouped[key].checkin_ids.includes(String(cId))) {
        grouped[key].checkin_ids.push(String(cId));
      }
      if (new Date(c.checkin_time).getTime() > new Date(grouped[key].checkin_time).getTime()) {
        const currentTotal = grouped[key].total_checkins;
        const currentIds = grouped[key].checkin_ids;
        grouped[key] = { 
          ...c, 
          total_checkins: currentTotal + 1, 
          unique_key: key,
          checkin_ids: currentIds
        };
      } else {
        grouped[key].total_checkins += 1;
      }
    }
  }
  
  // Create a fresh array for sorting to absolutely guarantee Vue reactivity
  const results = [...Object.values(grouped)];
  
  if (sortCheckinsBy.value === 'total_desc') {
    results.sort((a, b) => (b.total_checkins || 0) - (a.total_checkins || 0) || new Date(b.checkin_time).getTime() - new Date(a.checkin_time).getTime());
  } else if (sortCheckinsBy.value === 'total_asc') {
    results.sort((a, b) => (a.total_checkins || 0) - (b.total_checkins || 0) || new Date(b.checkin_time).getTime() - new Date(a.checkin_time).getTime());
  } else {
    results.sort((a, b) => new Date(b.checkin_time).getTime() - new Date(a.checkin_time).getTime());
  }
  
  return results;
});

const printTotalCheckins = computed(() => {
  return filteredCheckins.value.reduce((total, c) => total + (c.total_checkins || 1), 0);
});

const totalPages = computed(() => Math.ceil(filteredCheckins.value.length / itemsPerPage.value) || 1);

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);
  
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  
  return pages;
});

const paginatedCheckins = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return filteredCheckins.value.slice(start, start + itemsPerPage.value);
});

async function deleteCheckin(item) {
  if (deletingId.value) return;

  const displayName = item.user_name_khmer || item.user_name || 'Unknown Student';
  
  const confirmed = await confirmStore.showConfirm({
    title: 'Delete Check-In Record',
    message: `Are you sure you want to delete the check-in record for "${displayName}"? This action cannot be undone.`,
    confirmText: 'Delete',
    cancelText: 'Cancel',
    type: 'danger'
  });

  if (!confirmed) return;

  const uniqueId = item.unique_key || item.id || item._id;
  deletingId.value = uniqueId;

  try {
    const idsToDelete = (item.checkin_ids && item.checkin_ids.length > 0)
      ? item.checkin_ids
      : [item.id || item._id].filter(Boolean).map(String);

    if (idsToDelete.length === 0) {
      throw new Error('No check-in record ID found to delete.');
    }

    const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/admin/checkins/${idsToDelete.join(',')}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${authStore.token}`
      }
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || 'Failed to delete check-in record');
    }

    // Remove from local checkins state
    checkins.value = checkins.value.filter(c => {
      const cId = String(c.id || c._id);
      return !idsToDelete.includes(cId);
    });
    localStorage.setItem('library_admin_checkins_cache', JSON.stringify(checkins.value));

    toastStore.showSuccess(`Deleted check-in record for "${displayName}"`, 'Record Deleted');
  } catch (err) {
    console.error('Failed to delete check-in:', err);
    toastStore.show(err.message || 'Failed to delete check-in record.', { type: 'error', title: 'Error' });
  } finally {
    deletingId.value = null;
  }
}

function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return 'N/A';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}
</script>
