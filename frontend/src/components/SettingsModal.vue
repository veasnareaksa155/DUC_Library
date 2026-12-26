<template>
  <Teleport to="body">
    <Transition name="settings-modal">
    <div v-if="isOpen" class="fixed inset-0 z-[99999] flex items-center justify-center p-0 sm:p-6">
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/40 sm:backdrop-blur-sm transition-opacity" @click="close"></div>
      
      <!-- Modal -->
      <div class="modal-content relative bg-[var(--bg-primary)] sm:border border-[var(--border-color)] rounded-none sm:rounded-[var(--radius-xl)] shadow-2xl w-full h-full sm:max-w-4xl sm:h-[80vh] sm:max-h-[700px] flex flex-col overflow-hidden">
      
      <!-- Header (Fixed at top) -->
      <div class="flex items-center justify-between px-6 pb-4 sm:py-5 pt-[max(env(safe-area-inset-top),1rem)] sm:pt-5 border-b border-[var(--border-color)] bg-[var(--bg-secondary)]/50 shrink-0 relative z-30">
        <h2 class="text-xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
          <div class="p-2 bg-[var(--accent-primary)]/10 rounded-xl text-[var(--accent-primary)]">
            <Settings :size="20" stroke-width="2.5" />
          </div>
          {{ localeStore.t('settings') || 'Settings' }}
        </h2>
        <button @click="close" class="p-2 text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all">
          <X :size="22" stroke-width="2.5" />
        </button>
      </div>

      <!-- Body / Split Layout -->
      <div class="flex flex-1 overflow-hidden relative">
        
        <!-- Sidebar (Menu) -->
        <div :class="[
          'w-full sm:w-[260px] shrink-0 sm:border-r border-[var(--border-color)] bg-[var(--bg-primary)] sm:bg-[var(--bg-secondary)]/30 p-4 sm:p-5 flex flex-col space-y-2 custom-scrollbar overflow-y-auto absolute sm:relative inset-0 z-10 transition-transform duration-300 ease-in-out',
          showMobileMenu ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'
        ]">
          
          <button 
            @click="selectTab('appearance')" 
            :class="[
              'w-full flex items-center justify-between p-4 sm:px-4 sm:py-3.5 rounded-2xl sm:rounded-xl transition-all font-bold text-[1.05rem] sm:text-[0.95rem]',
              activeTab === 'appearance' 
                ? 'bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] sm:bg-[var(--accent-primary)] sm:text-white sm:shadow-md' 
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]/50 sm:hover:bg-[var(--accent-primary)]/5 sm:hover:text-[var(--accent-primary)]'
            ]"
          >
            <div class="flex items-center gap-3.5">
              <Palette :size="20" stroke-width="2.5" class="text-[var(--accent-primary)] sm:text-inherit" />
              <span>{{ localeStore.t('appearance') }}</span>
            </div>
            <ChevronRight :size="20" class="sm:hidden opacity-40" />
          </button>
          
          <button 
            @click="selectTab('language')" 
            :class="[
              'w-full flex items-center justify-between p-4 sm:px-4 sm:py-3.5 rounded-2xl sm:rounded-xl transition-all font-bold text-[1.05rem] sm:text-[0.95rem]',
              activeTab === 'language' 
                ? 'bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] sm:bg-[var(--accent-primary)] sm:text-white sm:shadow-md' 
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]/50 sm:hover:bg-[var(--accent-primary)]/5 sm:hover:text-[var(--accent-primary)]'
            ]"
          >
            <div class="flex items-center gap-3.5">
              <Globe :size="20" stroke-width="2.5" class="text-blue-500 sm:text-inherit" />
              <span>{{ localeStore.t('language') }}</span>
            </div>
            <ChevronRight :size="20" class="sm:hidden opacity-40" />
          </button>

          <button 
            @click="selectTab('security')" 
            :class="[
              'w-full flex items-center justify-between p-4 sm:px-4 sm:py-3.5 rounded-2xl sm:rounded-xl transition-all font-bold text-[1.05rem] sm:text-[0.95rem]',
              activeTab === 'security' 
                ? 'bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] sm:bg-[var(--accent-primary)] sm:text-white sm:shadow-md' 
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]/50 sm:hover:bg-[var(--accent-primary)]/5 sm:hover:text-[var(--accent-primary)]'
            ]"
          >
            <div class="flex items-center gap-3.5">
              <ShieldCheck :size="20" stroke-width="2.5" class="text-emerald-500 sm:text-inherit" />
              <span>{{ localeStore.t('security') }}</span>
            </div>
            <ChevronRight :size="20" class="sm:hidden opacity-40" />
          </button>

          <button 
            @click="selectTab('sessions')" 
            :class="[
              'w-full flex items-center justify-between p-4 sm:px-4 sm:py-3.5 rounded-2xl sm:rounded-xl transition-all font-bold text-[1.05rem] sm:text-[0.95rem]',
              activeTab === 'sessions' 
                ? 'bg-[var(--bg-secondary)]/80 text-[var(--text-primary)] sm:bg-[var(--accent-primary)] sm:text-white sm:shadow-md' 
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]/50 sm:hover:bg-[var(--accent-primary)]/5 sm:hover:text-[var(--accent-primary)]'
            ]"
          >
            <div class="flex items-center gap-3.5">
              <Laptop :size="20" stroke-width="2.5" class="text-blue-500 sm:text-inherit" />
              <span>{{ localeStore.t('sessions') }}</span>
            </div>
            <ChevronRight :size="20" class="sm:hidden opacity-40" />
          </button>

          <div class="mt-auto pt-4 border-t border-[var(--border-color)]">
            <button 
              @click="handleLogout" 
              class="w-full flex items-center justify-center sm:justify-start gap-3.5 p-4 sm:px-4 sm:py-3.5 rounded-2xl sm:rounded-xl transition-all font-bold text-[1.05rem] sm:text-[0.95rem] text-red-500 hover:bg-red-500/10 hover:text-red-600"
            >
              <LogOut :size="20" stroke-width="2.5" />
              <span>{{ localeStore.t('logout') }}</span>
            </button>
          </div>

        </div>

        <!-- Content Area -->
        <div :class="[
          'flex-1 flex flex-col bg-[var(--bg-primary)] absolute sm:relative inset-0 z-20 sm:z-10 transition-transform duration-300 ease-in-out',
          !showMobileMenu ? 'translate-x-0' : 'translate-x-full sm:translate-x-0'
        ]">
          
          <!-- Mobile Back Button Header -->
          <div class="sm:hidden flex items-center p-3 border-b border-[var(--border-color)] bg-[var(--bg-primary)] shrink-0">
            <button @click="backToMenu" class="flex items-center gap-1 text-[var(--accent-primary)] font-bold p-2 pr-4 rounded-xl hover:bg-[var(--accent-primary)]/10 transition-colors">
              <ChevronLeft :size="22" stroke-width="2.5" /> {{ localeStore.t('back') }}
            </button>
            <span class="absolute left-1/2 -translate-x-1/2 font-extrabold text-[1.1rem]">{{ localeStore.t(currentTabTitle.toLowerCase()) || currentTabTitle }}</span>
          </div>

          <!-- Scrollable Content -->
          <div class="flex-1 p-5 sm:p-8 overflow-y-auto custom-scrollbar">
            
            <!-- APPEARANCE TAB -->
            <div v-if="activeTab === 'appearance'" class="animate-fade-in space-y-3.5">
              <div class="hidden sm:block mb-4">
                <h3 class="text-xl font-extrabold text-[var(--text-primary)]">{{ localeStore.t('appearance') }}</h3>
                <p class="text-[0.85rem] text-[var(--text-secondary)] mt-0.5">
                  {{ localeStore.t('appearanceDesc') }}
                </p>
              </div>

              <!-- Dark / Light Mode Toggle Card -->
              <div class="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex items-center justify-between gap-4">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                    <Moon v-if="themeStore.isDark" :size="18" stroke-width="2.2" />
                    <Sun v-else :size="18" stroke-width="2.2" />
                  </div>
                  <div class="min-w-0">
                    <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)]">
                      {{ themeStore.isDark ? localeStore.t('darkMode') : localeStore.t('lightMode') }}
                    </h4>
                    <p class="text-[0.8rem] text-[var(--text-secondary)] truncate">
                      {{ themeStore.isDark ? localeStore.t('darkModeDesc') : localeStore.t('lightModeDesc') }}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  @click="themeStore.toggleTheme()"
                  class="px-3.5 py-2 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-color)] text-[var(--text-primary)] text-[0.82rem] font-semibold flex items-center gap-2 shrink-0 transition-all active:scale-95 cursor-pointer"
                >
                  <Sun v-if="themeStore.isDark" :size="15" />
                  <Moon v-else :size="15" />
                  <span>{{ themeStore.isDark ? localeStore.t('lightMode') : localeStore.t('darkMode') }}</span>
                </button>
              </div>

              <!-- Main & Button Color Customizer Card -->
              <div class="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] space-y-3.5">
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-9 h-9 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center shrink-0">
                      <Palette :size="18" stroke-width="2.2" />
                    </div>
                    <div>
                      <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)]">Theme Color</h4>
                      <p class="text-[0.8rem] text-[var(--text-secondary)]">Customize the main & button accent color across the app.</p>
                    </div>
                  </div>
                  <button
                    v-if="themeStore.accentColor !== 'default'"
                    type="button"
                    @click="themeStore.setAccentColor('default')"
                    class="text-[0.78rem] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-primary)] px-2.5 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] transition-colors cursor-pointer shrink-0"
                  >
                    Reset
                  </button>
                </div>

                <div class="flex items-center flex-wrap gap-2.5 pt-1">
                  <button
                    v-for="preset in PRESET_ACCENTS"
                    :key="preset.id"
                    type="button"
                    @click="themeStore.setAccentColor(preset.hex || 'default')"
                    :title="preset.name"
                    class="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 cursor-pointer relative border-2"
                    :style="{
                      backgroundColor: preset.hex || (themeStore.isDark ? '#C6A15B' : '#1B365D'),
                      borderColor: (themeStore.accentColor === (preset.hex || 'default')) ? 'var(--text-primary)' : 'transparent'
                    }"
                  >
                    <Check
                      v-if="themeStore.accentColor === (preset.hex || 'default')"
                      :size="14"
                      stroke-width="3"
                      class="text-white drop-shadow"
                    />
                  </button>

                  <!-- Custom Color Picker -->
                  <label
                    title="Pick any custom color"
                    class="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-110 border-2 relative overflow-hidden"
                    :style="{
                      background: 'conic-gradient(from 0deg, #ef4444, #f59e0b, #10b981, #3b82f6, #8b5cf6, #ec4899, #ef4444)',
                      borderColor: isCustomAccent ? 'var(--text-primary)' : 'transparent'
                    }"
                  >
                    <input
                      type="color"
                      :value="isCustomAccent ? themeStore.accentColor : '#6366f1'"
                      @input="themeStore.setAccentColor($event.target.value)"
                      class="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
                    />
                    <Check v-if="isCustomAccent" :size="14" stroke-width="3" class="text-white drop-shadow pointer-events-none" />
                  </label>
                </div>
              </div>
            </div>

            <!-- LANGUAGE TAB -->
            <div v-if="activeTab === 'language'" class="animate-fade-in">
              <div class="hidden sm:block mb-4">
                <h3 class="text-xl font-extrabold text-[var(--text-primary)]">{{ localeStore.t('languagePref') }}</h3>
                <p class="text-[0.85rem] text-[var(--text-secondary)] mt-0.5">
                  {{ localeStore.t('languagePrefDesc') }}
                </p>
              </div>

              <div class="flex flex-col gap-3">
                
                <!-- English Option -->
                <button 
                  @click="localeStore.setLanguage('en')"
                  :class="[
                    'group w-full flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer',
                    localeStore.currentLang === 'en' 
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/5' 
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                  ]"
                >
                  <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[var(--border-color)]">
                      <img src="https://flagcdn.com/w80/us.png" alt="English (US)" class="w-full h-full object-cover object-center" />
                    </div>
                    <div class="text-left">
                      <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)] leading-tight">{{ localeStore.t('english') }}</h4>
                      <p class="text-[0.8rem] text-[var(--text-secondary)] mt-0.5">{{ localeStore.t('americanEnglish') }}</p>
                    </div>
                  </div>
                  <div v-if="localeStore.currentLang === 'en'" class="w-5 h-5 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center">
                    <Check :size="12" stroke-width="3" />
                  </div>
                </button>

                <!-- Khmer Option -->
                <button 
                  @click="localeStore.setLanguage('km')"
                  :class="[
                    'group w-full flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer',
                    localeStore.currentLang === 'km' 
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/5' 
                      : 'border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]'
                  ]"
                >
                  <div class="flex items-center gap-3.5">
                    <div class="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-[var(--border-color)]">
                      <img src="https://flagcdn.com/w80/kh.png" alt="Khmer (Cambodia)" class="w-full h-full object-cover object-center" />
                    </div>
                    <div class="text-left">
                      <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)] leading-tight font-khmer">{{ localeStore.t('khmer') }}</h4>
                      <p class="text-[0.8rem] text-[var(--text-secondary)] mt-0.5">{{ localeStore.t('khmerLang') }}</p>
                    </div>
                  </div>
                  <div v-if="localeStore.currentLang === 'km'" class="w-5 h-5 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center">
                    <Check :size="12" stroke-width="3" />
                  </div>
                </button>
              </div>
            </div>

            <!-- SECURITY TAB -->
            <div v-if="activeTab === 'security'" class="animate-fade-in space-y-3.5">
              <div class="hidden sm:block mb-4">
                <h3 class="text-xl font-extrabold text-[var(--text-primary)]">{{ localeStore.t('security') }}</h3>
                <p class="text-[0.85rem] text-[var(--text-secondary)] mt-0.5">
                  {{ localeStore.t('twoFactorAuthDesc') }}
                </p>
              </div>

              <!-- 2FA Card -->
              <div class="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors hover:border-[var(--border-strong)]">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck :size="18" stroke-width="2.2" />
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)]">{{ localeStore.t('twoFactorAuth') }}</h4>
                      <span v-if="is2FAEnabled" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.7rem] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        <Check :size="11" stroke-width="3" /> {{ localeStore.t('enabled') }}
                      </span>
                      <span v-else class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.7rem] font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                        <AlertCircle :size="11" stroke-width="2.5" /> {{ localeStore.t('disabled') }}
                      </span>
                    </div>
                    <p class="text-[0.8rem] text-[var(--text-secondary)] mt-1 leading-snug">
                      {{ localeStore.t('protectAccountDesc') }}
                    </p>
                  </div>
                </div>

                <button v-if="!is2FAEnabled" @click="start2FASetup" :disabled="starting2FA" class="px-3.5 py-2 rounded-lg bg-[var(--accent-primary)] text-white text-[0.82rem] font-semibold whitespace-nowrap hover:opacity-90 active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <Loader2 v-if="starting2FA" class="animate-spin" :size="14" />
                  {{ localeStore.t('enable2FA') }}
                </button>
                <button v-else @click="handleDisable2FA" class="px-3.5 py-2 rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 text-[0.82rem] font-semibold whitespace-nowrap hover:bg-red-500 hover:text-white active:scale-95 transition-all shrink-0 cursor-pointer">
                  {{ localeStore.t('disable2FA') }}
                </button>
              </div>

              <!-- Google Account Card -->
              <div class="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors hover:border-[var(--border-strong)]">
                <div class="flex items-start gap-3 min-w-0">
                  <img v-if="authStore.googleLink.connected && authStore.googleLink.google_picture" :src="authStore.googleLink.google_picture" alt="Google" class="w-9 h-9 rounded-lg object-cover shrink-0 mt-0.5 border border-[var(--border-color)]" />
                  <div v-else class="w-9 h-9 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center shrink-0 mt-0.5">
                    <svg class="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>

                  <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)]">{{ localeStore.t('googleAccount') }}</h4>
                      <span v-if="authStore.googleLink.connected" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.7rem] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        <Check :size="11" stroke-width="3" /> {{ localeStore.t('connected') }}
                      </span>
                      <span v-else class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.7rem] font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/20">
                        {{ localeStore.t('notConnected') }}
                      </span>
                    </div>
                    <p v-if="authStore.googleLink.connected" class="text-[0.8rem] text-[var(--text-secondary)] mt-1 truncate">
                      <span class="font-semibold text-[var(--text-primary)]">{{ authStore.googleLink.google_name }}</span> · {{ authStore.googleLink.google_email }}
                    </p>
                    <p v-else class="text-[0.8rem] text-[var(--text-secondary)] mt-1 leading-snug">
                      {{ localeStore.t('connectGoogleDesc') }}
                    </p>
                  </div>
                </div>

                <button v-if="!authStore.googleLink.connected" @click="handleConnectGoogle" :disabled="connectingGoogle" class="px-3.5 py-2 rounded-lg bg-white text-slate-800 border border-slate-200 dark:bg-slate-800 dark:text-white dark:border-slate-700 text-[0.82rem] font-semibold whitespace-nowrap hover:bg-slate-50 dark:hover:bg-slate-700 active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-2 shrink-0 cursor-pointer">
                  <Loader2 v-if="connectingGoogle" class="animate-spin" :size="14" />
                  {{ localeStore.t('connectGoogle') }}
                </button>
                <button v-else @click="handleDisconnectGoogle" :disabled="disconnectingGoogle" class="px-3.5 py-2 rounded-lg bg-red-500/10 text-red-500 border border-red-500/20 text-[0.82rem] font-semibold whitespace-nowrap hover:bg-red-500 hover:text-white active:scale-95 transition-all disabled:opacity-60 flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <Loader2 v-if="disconnectingGoogle" class="animate-spin" :size="14" />
                  {{ localeStore.t('disconnectGoogle') }}
                </button>
              </div>
            </div>

            <!-- SESSIONS TAB -->
            <div v-if="activeTab === 'sessions'" class="animate-fade-in">
              <div class="hidden sm:block mb-4">
                <h3 class="text-xl font-extrabold text-[var(--text-primary)]">{{ localeStore.t('activeSessions') }}</h3>
                <p class="text-[0.85rem] text-[var(--text-secondary)] mt-0.5">
                  {{ localeStore.t('activeSessionsDesc') }}
                </p>
              </div>

              <div v-if="loading && authStore.sessions.length === 0" class="flex justify-center p-10">
                <Loader2 class="animate-spin text-[var(--accent-primary)]" :size="32" />
              </div>
              
              <div v-else-if="authStore.sessions.length === 0 && !loading" class="text-center p-8 text-[var(--text-muted)] border border-dashed border-[var(--border-color)] rounded-xl bg-[var(--bg-secondary)]/30">
                <ShieldCheck :size="40" class="mx-auto mb-3 opacity-50" />
                <p class="font-bold text-[0.95rem]">{{ localeStore.t('noActiveSessions') }}</p>
                <p class="text-[0.8rem] mt-1">{{ localeStore.t('notLoggedInAnywhere') }}</p>
              </div>

              <div v-else class="space-y-3">
                <div 
                  v-for="session in authStore.sessions" 
                  :key="session.id"
                  @click="selectedSession = session"
                  class="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors group cursor-pointer"
                >
                  <div class="flex items-start gap-3 flex-1 min-w-0">
                    <!-- Device Icon -->
                    <div class="w-9 h-9 shrink-0 rounded-lg bg-[var(--bg-secondary)] flex items-center justify-center group-hover:bg-[var(--accent-primary)]/10 group-hover:text-[var(--accent-primary)] transition-colors text-[var(--text-muted)] mt-0.5">
                      <Laptop v-if="session.device_type === 'desktop'" :size="18" stroke-width="2.2" />
                      <Smartphone v-else-if="session.device_type === 'mobile'" :size="18" stroke-width="2.2" />
                      <Monitor v-else :size="18" stroke-width="2.2" />
                    </div>

                    <!-- Details -->
                    <div class="flex-1 min-w-0">
                      <div class="flex flex-wrap items-center gap-2">
                        <h4 class="font-bold text-[0.95rem] text-[var(--text-primary)] truncate">
                          {{ session.device_name || session.os || localeStore.t('unknownDevice') }}
                        </h4>
                        <span v-if="session.id === currentSessionId" class="inline-flex items-center px-2 py-0.5 rounded-full text-[0.65rem] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-wider">
                          {{ localeStore.t('current') }}
                        </span>
                      </div>
                      <p class="text-[0.8rem] text-[var(--text-secondary)] truncate mt-0.5">
                        {{ session.os || localeStore.t('unknownOS') }} &middot; {{ session.browser || localeStore.t('unknownBrowser') }}
                      </p>
                      <p class="text-[0.75rem] text-[var(--text-muted)] mt-0.5">
                        {{ session.location || localeStore.t('unknownLocation') }} &middot; {{ new Date(session.created_at).toLocaleString() }}
                      </p>
                    </div>
                  </div>

                  <!-- Action -->
                  <div class="shrink-0" v-if="session.id !== currentSessionId">
                    <button 
                      @click.stop="terminate(session.id)"
                      :disabled="terminatingId === session.id"
                      class="w-full sm:w-auto text-[0.82rem] font-semibold px-3.5 py-2 rounded-lg border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Loader2 v-if="terminatingId === session.id" :size="14" class="animate-spin" />
                      <LogOut v-else :size="14" stroke-width="2.2" />
                      {{ terminatingId === session.id ? localeStore.t('terminating') : localeStore.t('terminate') }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Session Detail Sub-view -->
          <Transition name="slide-left">
            <div v-if="selectedSession" class="absolute inset-0 z-50 bg-[var(--bg-primary)] flex flex-col">
            <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-primary)] shrink-0">
              <button @click="selectedSession = null" class="p-1.5 -ml-1.5 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors cursor-pointer">
                <ChevronLeft :size="20" stroke-width="2.5" />
              </button>
              <h3 class="font-bold text-[1rem] text-[var(--text-primary)]">{{ localeStore.t('sessionDetails') }}</h3>
            </div>
            
            <div class="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 custom-scrollbar bg-[var(--bg-primary)]">
              <!-- Compact Device Header -->
              <div class="flex items-center gap-3.5 p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)]">
                 <div class="w-11 h-11 rounded-lg bg-[var(--accent-primary)]/10 flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                    <Laptop v-if="selectedSession.device_type === 'desktop'" :size="22" stroke-width="2.2" />
                    <Smartphone v-else-if="selectedSession.device_type === 'mobile'" :size="22" stroke-width="2.2" />
                    <Monitor v-else :size="22" stroke-width="2.2" />
                 </div>
                 <div class="min-w-0 flex-1">
                   <div class="flex items-center gap-2 flex-wrap">
                     <span class="font-bold text-[0.95rem] text-[var(--text-primary)] truncate">{{ selectedSession.device_name || selectedSession.os || localeStore.t('unknownDevice') }}</span>
                     <span v-if="selectedSession.id === currentSessionId" class="inline-flex items-center px-2 py-0.5 rounded-full text-[0.65rem] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-wider">
                       {{ localeStore.t('current') }}
                     </span>
                   </div>
                   <p class="text-[0.78rem] text-[var(--text-secondary)] truncate mt-0.5">{{ selectedSession.os || localeStore.t('unknownOS') }}</p>
                 </div>
              </div>
              
              <!-- Info List -->
              <div class="rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] divide-y divide-[var(--border-color)]/60">
                 <div class="flex items-center justify-between gap-4 px-4 py-2.5 text-[0.82rem]">
                   <span class="text-[var(--text-muted)] font-medium">{{ localeStore.t('browser') }}</span>
                   <span class="font-semibold text-[var(--text-primary)] text-right">{{ selectedSession.browser || 'Unknown' }}</span>
                 </div>
                 
                 <div class="flex items-center justify-between gap-4 px-4 py-2.5 text-[0.82rem]">
                   <span class="text-[var(--text-muted)] font-medium">{{ localeStore.t('locationIP') }}</span>
                   <span class="font-semibold text-[var(--text-primary)] text-right">{{ selectedSession.location || localeStore.t('unknownLocation') }} &middot; {{ selectedSession.ip_address || localeStore.t('hidden') }}</span>
                 </div>
                 
                 <div class="flex items-center justify-between gap-4 px-4 py-2.5 text-[0.82rem]">
                   <span class="text-[var(--text-muted)] font-medium">{{ localeStore.t('signInTime') }}</span>
                   <span class="font-semibold text-[var(--text-primary)] text-right">{{ new Date(selectedSession.created_at).toLocaleString() }}</span>
                 </div>
                 
                 <div class="flex items-center justify-between gap-4 px-4 py-2.5 text-[0.82rem]">
                   <span class="text-[var(--text-muted)] font-medium">{{ localeStore.t('lastActive') }}</span>
                   <span class="font-semibold text-[var(--text-primary)] text-right">{{ new Date(selectedSession.last_active).toLocaleString() }}</span>
                 </div>
              </div>

              <!-- Terminate Button -->
              <button 
                v-if="selectedSession.id !== currentSessionId"
                @click="terminate(selectedSession.id)"
                :disabled="terminatingId === selectedSession.id"
                class="w-full py-2.5 rounded-lg font-semibold text-[0.85rem] text-red-500 bg-red-500/10 border border-red-500/20 hover:bg-red-500 hover:text-white active:scale-[0.99] transition-all flex justify-center items-center gap-1.5 cursor-pointer"
              >
                <LogOut v-if="terminatingId !== selectedSession.id" :size="15" stroke-width="2.2" />
                <Loader2 v-else :size="15" class="animate-spin" />
                {{ terminatingId === selectedSession.id ? localeStore.t('terminating') : localeStore.t('terminateSession') }}
              </button>
            </div>
          </div>
          </Transition>

          <!-- 2FA Setup Modal -->
          <Transition name="slide-left">
            <div v-if="show2FAModal" class="absolute inset-0 z-50 bg-[var(--bg-primary)] flex flex-col">
              <div class="flex items-center gap-3 p-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)] shrink-0">
                <button @click="show2FAModal = false" class="p-2 -ml-2 rounded-xl hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors">
                  <ChevronLeft :size="24" stroke-width="2.5" />
                </button>
                <h3 class="font-black text-[1.2rem] text-[var(--text-primary)] tracking-tight">{{ localeStore.t('enable2FA') }}</h3>
              </div>
              
              <div class="flex-1 overflow-hidden relative">
                <div class="absolute inset-0 flex transition-transform duration-500 ease-in-out" :style="{ transform: setup2FAStep === 'verify' ? 'translateX(-50%)' : 'translateX(0)', width: '200%' }">
                  
                  <!-- Step 1: Setup -->
                  <div class="w-1/2 h-full overflow-y-auto p-6 sm:p-8 flex flex-col items-center text-center">
                    <ShieldCheck :size="48" class="text-[var(--accent-primary)] mb-6" />
                    <h4 class="text-xl font-bold mb-2">{{ localeStore.t('setupAuthenticator') }}</h4>
                    <p class="text-[0.95rem] text-[var(--text-secondary)] max-w-sm mb-6">
                      {{ localeStore.t('setupAuthenticatorDesc') }}
                    </p>

                    <!-- Manual Key -->
                    <div v-if="!showQR" class="w-full max-w-sm mb-6 animate-fade-in flex flex-col items-center justify-center">
                      <div class="group cursor-pointer w-full flex flex-col items-center" @click="copySecret">
                        <div class="relative w-full">
                          <div class="w-full bg-[var(--bg-card)] border-2 border-[var(--border-color)] px-4 py-4 rounded-2xl font-mono text-[var(--text-primary)] tracking-widest text-lg sm:text-xl group-hover:border-[var(--border-color)] group-hover:shadow-lg group-hover:shadow-none transition-all flex justify-center items-center overflow-hidden">
                            <span class="truncate">{{ twoFASecret || localeStore.t('loading') }}</span>
                            <div class="absolute right-3 shrink-0 p-2 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-muted)] group-hover:text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)]/10 transition-colors">
                              <Copy v-if="!copied" :size="20" />
                              <Check v-else :size="20" class="text-emerald-500" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <button @click="showQR = true" class="mt-4 text-sm font-bold text-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors">
                        {{ localeStore.t('scanQRCode') }}
                      </button>
                    </div>

                    <!-- QR Code -->
                    <div v-else class="w-full max-w-sm mb-6 animate-fade-in flex flex-col items-center">
                      <div class="bg-white p-4 rounded-3xl shadow-md mb-4 inline-block border-2 border-[var(--border-color)]">
                        <img :src="twoFAQrCode" class="w-48 h-48" alt="2FA QR Code" />
                      </div>
                      <button @click="showQR = false" class="text-sm font-bold text-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors">
                        {{ localeStore.t('enterSetupKey') }}
                      </button>
                    </div>

                    <div class="mt-auto pt-8 w-full max-w-sm">
                      <button @click="setup2FAStep = 'verify'" class="w-full bg-[var(--text-primary)] text-[var(--bg-primary)] hover:bg-[var(--accent-primary)] hover:text-white font-black text-[1.05rem] py-4 rounded-[16px] shadow-[0_4px_14px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_25px_rgba(99,102,241,0.4)] transition-all flex items-center justify-center gap-2 group">
                        {{ localeStore.t('proceedToVerify') }}
                        <ChevronRight :size="20" stroke-width="3" class="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  <!-- Step 2: Verify -->
                  <div class="w-1/2 h-full overflow-y-auto p-6 sm:p-8 flex flex-col items-center text-center relative">
                    <div class="w-full max-w-sm flex items-center justify-start mb-6 absolute top-6 left-6 sm:left-8">
                      <button @click="setup2FAStep = 'setup'" class="flex items-center gap-1.5 text-sm font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <ChevronLeft :size="18" stroke-width="3" /> {{ localeStore.t('back') }}
                      </button>
                    </div>

                    <div class="w-16 h-16 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center text-[var(--accent-primary)] mb-6 mt-12 sm:mt-10">
                      <Lock :size="32" stroke-width="2.5" />
                    </div>
                    
                    <h4 class="text-xl font-bold mb-2">{{ localeStore.t('verifyCode') }}</h4>
                    <p class="text-[0.95rem] text-[var(--text-secondary)] max-w-sm mb-10">
                      {{ localeStore.t('verifyCodeDesc') }}
                    </p>

                    <div class="w-full max-w-sm mx-auto">
                      <OTPInput v-model="twoFAVerifyCode" class="mb-8" />
                      
                      <button @click="confirm2FASetup" :disabled="verifying2FA || twoFAVerifyCode.length !== 6" class="w-full bg-[var(--accent-primary)] hover:bg-[var(--accent-primary)] disabled:opacity-50 disabled:hover:bg-[var(--accent-primary)] text-white font-black text-[1.05rem] py-4 rounded-[16px] transition-all shadow-[0_4px_14px_rgba(99,102,241,0.2)] flex items-center justify-center">
                        <Loader2 v-if="verifying2FA" class="animate-spin mr-2" :size="20"/>
                        {{ localeStore.t('verifyAndEnable') }}
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </Transition>

        </div>
      </div>
      </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, computed, toRef } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useToastStore } from '../stores/toast';
import { useConfirmStore } from '../stores/confirm';
import { useThemeStore, PRESET_ACCENTS } from '../stores/theme';
import { useLocaleStore } from '../stores/locale';
import { useRouter } from 'vue-router';
import { jwtDecode } from 'jwt-decode';
import OTPInput from './OTPInput.vue';
import { requestGoogleAccessToken } from '../utils/googleAuth';
import { 
  Settings, X, Loader2, Laptop, Smartphone, Monitor,
  Moon, Sun, Globe, Palette, ShieldCheck, LogOut, Check,
  ChevronRight, ChevronLeft, AlertCircle, Copy, Lock
} from 'lucide-vue-next';
import { useModalScrollLock } from '../composables/useModalScrollLock';

const props = defineProps({
  isOpen: Boolean
});

const emit = defineEmits(['close']);

// Lock scroll when modal is open
useModalScrollLock(toRef(props, 'isOpen'));

const authStore = useAuthStore();
const toastStore = useToastStore();
const confirmStore = useConfirmStore();
const themeStore = useThemeStore();
const isCustomAccent = computed(() => {
  return themeStore.accentColor !== 'default' && !PRESET_ACCENTS.some(p => p.hex === themeStore.accentColor);
});
const localeStore = useLocaleStore();
const router = useRouter();

const loading = ref(false);
const terminatingId = ref(null);
const activeTab = ref('appearance');
const showMobileMenu = ref(true);
const selectedSession = ref(null);

const is2FAEnabled = computed(() => authStore.is2FAEnabled);
const show2FAModal = ref(false);
const setup2FAStep = ref('setup');
const showQR = ref(false);
const starting2FA = ref(false);
const twoFASecret = ref('');
const twoFAQrCode = ref('');
const twoFAVerifyCode = ref('');
const verifying2FA = ref(false);
const copied = ref(false);
const connectingGoogle = ref(false);
const disconnectingGoogle = ref(false);

const copySecret = () => {
  if (!twoFASecret.value) return;
  navigator.clipboard.writeText(twoFASecret.value);
  copied.value = true;
  toastStore.show('Copied to clipboard!', { type: 'success' });
  setTimeout(() => { copied.value = false; }, 2000);
};

const currentTabTitle = computed(() => {
  if (activeTab.value === 'appearance') return 'Appearance';
  if (activeTab.value === 'language') return 'Language';
  if (activeTab.value === 'security') return 'Security';
  if (activeTab.value === 'sessions') return 'Sessions';
  return '';
});

const currentSessionId = computed(() => {
  if (!authStore.token) return null;
  try {
    const decoded = jwtDecode(authStore.token);
    return decoded.session_id;
  } catch (e) {
    return null;
  }
});

watch(() => props.isOpen, async (newVal) => {
  if (newVal) {
    loading.value = true;
    activeTab.value = 'appearance';
    showMobileMenu.value = true;
    show2FAModal.value = false;
    twoFAVerifyCode.value = '';
    await authStore.fetchSessions();
    await authStore.check2FAStatus();
    await authStore.checkGoogleLinkStatus();
    loading.value = false;
  }
});

function selectTab(tab) {
  activeTab.value = tab;
  showMobileMenu.value = false;
  selectedSession.value = null;
}

function backToMenu() {
  showMobileMenu.value = true;
  selectedSession.value = null;
  show2FAModal.value = false;
}

function close() {
  emit('close');
}

async function handleLogout() {
  const confirmed = await confirmStore.showConfirm({
    title: 'Log Out',
    message: 'Are you sure you want to log out of this device?',
    confirmText: 'Log Out',
    type: 'danger'
  });
  if (!confirmed) return;
  
  close();
  authStore.logout();
  router.push('/login');
}

async function terminate(id) {
  const confirmed = await confirmStore.showConfirm({
    title: 'Terminate Session',
    message: 'Are you sure you want to terminate this session? The device will be logged out immediately.',
    confirmText: 'Terminate',
    type: 'danger'
  });
  if (!confirmed) return;

  terminatingId.value = id;
  const success = await authStore.terminateSession(id);
  if (success) {
    toastStore.show('Session terminated successfully.', { type: 'success' });
    if (selectedSession.value?.id === id) {
      selectedSession.value = null;
    }
    if (id === currentSessionId.value) {
      close();
      authStore.logout();
      router.push('/login');
    }
  } else {
    toastStore.show('Failed to terminate session.', { type: 'error' });
  }
  terminatingId.value = null;
}

async function start2FASetup() {
  starting2FA.value = true;
  try {
    const data = await authStore.generate2FA();
    twoFASecret.value = data.secret;
    twoFAQrCode.value = data.qrCodeUrl;
    setup2FAStep.value = 'setup';
    showQR.value = false;
    show2FAModal.value = true;
  } catch (err) {
    toastStore.show('Failed to start 2FA setup', { type: 'error' });
  } finally {
    starting2FA.value = false;
  }
}

async function confirm2FASetup() {
  if (!twoFAVerifyCode.value || twoFAVerifyCode.value.length !== 6) return;
  verifying2FA.value = true;
  try {
    await authStore.verify2FASetup(twoFAVerifyCode.value);
    is2FAEnabled.value = true;
    show2FAModal.value = false;
    twoFAVerifyCode.value = '';
    toastStore.show('Two-Factor Authentication Enabled', { type: 'success' });
  } catch (err) {
    toastStore.show(err.message || 'Invalid code', { type: 'error' });
  } finally {
    verifying2FA.value = false;
  }
}

async function handleDisable2FA() {
  const confirmed = await confirmStore.showConfirm({
    title: 'Disable 2FA',
    message: 'Are you sure you want to disable Two-Factor Authentication? Your account will be less secure.',
    confirmText: 'Disable 2FA',
    type: 'danger'
  });
  if (!confirmed) return;

  try {
    await authStore.disable2FA();
    is2FAEnabled.value = false;
    toastStore.show('2FA Disabled', { type: 'success' });
  } catch (err) {
    toastStore.show('Failed to disable 2FA', { type: 'error' });
  }
}

async function handleConnectGoogle() {
  connectingGoogle.value = true;
  try {
    const accessToken = await requestGoogleAccessToken();
    await authStore.connectGoogleAccount(accessToken);
    toastStore.show('Google account connected! You can now sign in directly with Google.', { type: 'success' });
  } catch (err) {
    toastStore.show(err.message || 'Failed to connect Google account', { type: 'error' });
  } finally {
    connectingGoogle.value = false;
  }
}

async function handleDisconnectGoogle() {
  const confirmed = await confirmStore.showConfirm({
    title: 'Disconnect Google Account',
    message: 'Are you sure you want to disconnect your Google account? You will no longer be able to log in with Google until you reconnect it.',
    confirmText: 'Disconnect',
    type: 'danger'
  });
  if (!confirmed) return;

  disconnectingGoogle.value = true;
  try {
    await authStore.disconnectGoogleAccount();
    toastStore.show('Google account disconnected', { type: 'success' });
  } catch (err) {
    toastStore.show(err.message || 'Failed to disconnect Google account', { type: 'error' });
  } finally {
    disconnectingGoogle.value = false;
  }
}
</script>

<style scoped>
.slide-left-enter-active,
.slide-left-leave-active {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-left-enter-from,
.slide-left-leave-to {
  transform: translateX(100%);
}
</style>
