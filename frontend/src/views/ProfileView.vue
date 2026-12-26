<template>
  <div class="max-w-[1280px] mx-auto px-4 lg:px-6 pt-6 pb-16">
    
    <!-- Profile Header Card -->
    <div class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-[var(--shadow-subtle)] overflow-hidden mb-5">
      <div class="h-1.5 bg-[var(--accent-primary)]"></div>
      <div class="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left min-w-0">
          <!-- Profile Avatar -->
          <div class="relative group cursor-pointer shrink-0" @click="triggerPhotoSelect" title="Click to Change Profile Photo">
            <div class="w-20 h-20 rounded-full border-2 border-[var(--border-strong)] p-0.5 bg-[var(--bg-secondary)] overflow-hidden">
              <div class="w-full h-full rounded-full overflow-hidden bg-[var(--accent-primary)] flex items-center justify-center relative">
                <img v-if="user?.profile_photo" :src="user.profile_photo" class="w-full h-full object-cover" alt="Profile Photo" />
                <span v-else class="font-serif-classic text-3xl font-bold text-white dark:text-[#12151A]">{{ (user?.name_latin || user?.name || 'S').charAt(0).toUpperCase() }}</span>
                
                <!-- Hover Overlay -->
                <div v-if="!uploading" class="absolute inset-0 bg-black/55 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Camera :size="18" class="text-white" />
                </div>

                <!-- Uploading Overlay -->
                <div v-if="uploading" class="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20">
                  <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Profile Details -->
          <div class="min-w-0">
            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-1">
              <h2 class="font-serif-classic text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight truncate">{{ user?.name_latin || user?.name }}</h2>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-[0.72rem] font-semibold uppercase tracking-wider border bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--accent-primary)]">
                {{ authStore.isAdmin ? 'Administrator' : (user?.student_id || 'Student') }}
              </span>
            </div>
            
            <div v-if="user?.name_khmer" class="text-[0.92rem] text-[var(--text-secondary)] mb-1.5">{{ user.name_khmer }}</div>
            
            <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-[0.82rem] text-[var(--text-muted)]">
              <span class="inline-flex items-center gap-1.5"><Mail :size="13" /> {{ user?.email }}</span>
              <span v-if="user?.dorm_room && !authStore.isAdmin" class="inline-flex items-center gap-1.5"><DoorOpen :size="13" /> Room {{ user.dorm_room }}</span>
            </div>
          </div>
        </div>

        <!-- Quick Action -->
        <button 
          type="button"
          @click="triggerPhotoSelect"
          :disabled="uploading"
          class="px-3.5 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] text-[0.8rem] font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Camera :size="14" />
          <span>{{ uploading ? 'Saving...' : 'Change Photo' }}</span>
        </button>
      </div>
    </div>
    
    <!-- Alerts -->
    <div v-if="!user?.student_id && !authStore.isAdmin" class="flex items-start gap-3 p-4 bg-[var(--info-bg)] border border-[var(--info)]/25 rounded-xl mb-5">
      <Info :size="17" class="text-[var(--info)] shrink-0 mt-0.5" />
      <div>
        <h4 class="text-[0.85rem] font-semibold text-[var(--text-primary)] mb-0.5">Imported Student Account</h4>
        <p class="text-[0.8rem] text-[var(--text-secondary)] leading-relaxed m-0">If your account was imported from Google Sheet, log in with your <strong>Student ID</strong> (e.g. <code>DUC2024-0060</code>) as username and password to access your verified profile.</p>
      </div>
    </div>

    <input type="file" ref="fileInputRef" accept="image/*" @change="onPhotoSelected" class="hidden" />

    <!-- Info Tabs & Card -->
    <div v-if="user">
      <!-- Tab Buttons -->
      <div class="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] mb-4">
        <button
          type="button"
          @click="activeInfoTab = 'academic'"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[0.84rem] font-semibold transition-all cursor-pointer"
          :class="activeInfoTab === 'academic'
            ? 'bg-[var(--accent-primary)] text-white dark:text-[#12151A] shadow-sm'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'"
        >
          <ShieldCheck v-if="authStore.isAdmin" :size="15" />
          <GraduationCap v-else :size="15" />
          <span>{{ authStore.isAdmin ? 'Administrator Details' : 'Academic Information' }}</span>
        </button>

        <button
          type="button"
          @click="activeInfoTab = 'personal'"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-[0.84rem] font-semibold transition-all cursor-pointer"
          :class="activeInfoTab === 'personal'
            ? 'bg-[var(--accent-primary)] text-white dark:text-[#12151A] shadow-sm'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'"
        >
          <UserCheck :size="15" />
          <span>Personal Information</span>
        </button>
      </div>

      <!-- Academic Information Card (Student) -->
      <div v-if="activeInfoTab === 'academic' && !authStore.isAdmin" class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5 shadow-[var(--shadow-subtle)]">
        <div class="flex justify-between items-center mb-3 pb-3 border-b border-[var(--border-color)]">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center">
              <GraduationCap :size="16" />
            </div>
            <h4 class="text-[0.95rem] font-bold text-[var(--text-primary)] m-0">Academic Information</h4>
          </div>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--success-bg)] text-[var(--success)] rounded-full text-[0.68rem] font-semibold uppercase tracking-wider border border-[var(--success)]/20"><Lock :size="10" /> Verified</span>
        </div>
        
        <div class="divide-y divide-[var(--border-color)]/60">
          <div v-for="(val, label) in {
            'Major (ជំនាញ)': user.major,
            'Degree Level': user.degree_level,
            'Class Code': user.class_code,
            'Status': user.status || 'Active Student',
            'Academic Year': user.academic_year,
            'Generation': user.generation,
            'BacII Grade': user.bac2_grade ? `Grade ${user.bac2_grade}` : null
          }" :key="label" class="flex justify-between items-center gap-4 py-2.5 text-[0.84rem]">
            <span class="text-[var(--text-muted)]">{{ label }}</span>
            <span class="font-semibold text-[var(--text-primary)] text-right">{{ val || 'N/A' }}</span>
          </div>
        </div>
      </div>

      <!-- Admin Details Card -->
      <div v-else-if="activeInfoTab === 'academic' && authStore.isAdmin" class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5 shadow-[var(--shadow-subtle)]">
        <div class="flex justify-between items-center mb-3 pb-3 border-b border-[var(--border-color)]">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center">
              <ShieldCheck :size="16" />
            </div>
            <h4 class="text-[0.95rem] font-bold text-[var(--text-primary)] m-0">Administrator Details</h4>
          </div>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--warning-bg)] text-[var(--warning)] rounded-full text-[0.68rem] font-semibold uppercase tracking-wider border border-[var(--warning)]/20"><Lock :size="10" /> Unrestricted</span>
        </div>
        
        <div class="divide-y divide-[var(--border-color)]/60 text-[0.84rem]">
          <div class="flex justify-between items-center py-2.5"><span class="text-[var(--text-muted)]">Role Level</span><span class="font-semibold text-[var(--text-primary)]">System Administrator</span></div>
          <div class="flex justify-between items-center py-2.5"><span class="text-[var(--text-muted)]">Permissions</span><span class="font-semibold text-[var(--text-primary)]">Full Access</span></div>
          <div class="flex justify-between items-center py-2.5"><span class="text-[var(--text-muted)]">Account Created</span><span class="font-semibold text-[var(--text-primary)] tabular-nums">{{ user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A' }}</span></div>
        </div>
      </div>

      <!-- Personal Info Card -->
      <div v-else-if="activeInfoTab === 'personal'" class="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5 shadow-[var(--shadow-subtle)]">
        <div class="flex justify-between items-center mb-3 pb-3 border-b border-[var(--border-color)]">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] flex items-center justify-center">
              <UserCheck :size="16" />
            </div>
            <h4 class="text-[0.95rem] font-bold text-[var(--text-primary)] m-0">Personal Information</h4>
          </div>
          <span class="inline-flex items-center gap-1 px-2 py-0.5 bg-[var(--success-bg)] text-[var(--success)] rounded-full text-[0.68rem] font-semibold uppercase tracking-wider border border-[var(--success)]/20"><Lock :size="10" /> Verified</span>
        </div>
        
        <div class="divide-y divide-[var(--border-color)]/60">
          <div v-for="(val, label) in {
            'Gender (ភេទ)': user.gender,
            'Date of Birth': user.dob,
            'Birth Province': user.pob,
            'High School': user.high_school,
            'Personal Phone': user.phone,
            'Guardian Phone': user.guardian_phone
          }" :key="label" class="flex justify-between items-center gap-4 py-2.5 text-[0.84rem]">
            <span class="text-[var(--text-muted)]">{{ label }}</span>
            <span class="font-semibold text-[var(--text-primary)] text-right tabular-nums" :class="label.includes('Phone') ? 'font-mono text-[0.82rem]' : ''">{{ val || 'N/A' }}</span>
          </div>

          <div class="flex justify-between items-center gap-4 py-2.5 text-[0.84rem]">
            <span class="text-[var(--text-muted)]">Telegram</span>
            <a v-if="user.telegram" :href="user.telegram.startsWith('http') ? user.telegram : 'https://' + user.telegram" target="_blank" class="font-semibold text-[var(--accent-primary)] hover:underline text-right">
              {{ user.telegram }}
            </a>
            <span v-else class="font-semibold text-[var(--text-primary)] text-right">N/A</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useToastStore } from '../stores/toast';
import { GraduationCap, UserCheck, Info, Camera, Lock, ShieldCheck, Mail, DoorOpen } from 'lucide-vue-next';

const authStore = useAuthStore();
const toastStore = useToastStore();
const user = computed(() => authStore.user);

const fileInputRef = ref(null);
const uploading = ref(false);
const activeInfoTab = ref('academic');

function triggerPhotoSelect() {
  if (fileInputRef.value) {
    fileInputRef.value.click();
  }
}

function compressAndResizeImage(file, maxWidth = 400, maxHeight = 400, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function onPhotoSelected(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  if (file.size > 10 * 1024 * 1024) {
    photoError.value = 'Image file size must be less than 10MB.';
    return;
  }

  uploading.value = true;

  try {
    const compressedDataUrl = await compressAndResizeImage(file, 400, 400, 0.75);

    const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/auth/profile-photo`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authStore.token}`
      },
      body: JSON.stringify({ profile_photo: compressedDataUrl })
    });

    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch (e) {
      data = {};
    }

    if (res.ok) {
      if (data.user) {
        authStore.userData = { ...authStore.userData, profile_photo: data.user.profile_photo };
        localStorage.setItem('duc_user', JSON.stringify(authStore.userData));
      }
      toastStore.show('Profile photo updated successfully!', { type: 'success', title: 'Photo Updated' });
    } else {
      throw new Error(data.message || 'Failed to update photo');
    }
  } catch (error) {
    console.error('Photo upload error:', error);
    toastStore.show(error.message || 'Failed to upload photo', { type: 'error', title: 'Upload Failed' });
  } finally {
    uploading.value = false;
    if (fileInputRef.value) {
      fileInputRef.value.value = '';
    }
  }
}
</script>
