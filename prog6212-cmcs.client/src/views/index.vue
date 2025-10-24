<script setup lang="ts">
  import { useAuthStore } from '@/stores/auth';
  import AcademicAndCoordinatorPageView from '@/components/AcademincAndCoordinatorPageView.vue';
  import LecturerPageView from '@/components/LecturerPageView.vue';

  const { user, logout } = useAuthStore();
</script>

<template>
  <div class="dashboard-layout">
    <!-- HEADER -->
    <UHeader class="custom-header">
      <template #title>
        <h1>{{ user.role }} Dashboard</h1>
      </template>

      <template #right>
        <div class="header-actions">
          <div class="user-info">
            
            <span>{{ user.name }}</span>
          </div>
     
          <UButton class="logout-btn" @click="logout" icon="i-lucide-log-out" >
            Logout
          </UButton>
        </div>
      </template>
    </UHeader>

    <!-- MAIN -->
    <UMain class="main-content">
      <div class="page-wrapper">
        <AcademicAndCoordinatorPageView v-if="user.role === 'AcademicManager' || user.role === 'ProgrammeCoordinator'" />
        <LecturerPageView v-else-if="user.role === 'Lecturer'" />
        <div v-else class="unauthorized">
          <p>Unauthorized Role: {{ user.role }}</p>
        </div>
      </div>
    </UMain>
  </div>
</template>

<style scoped>
  /* ======== GERAL ======== */
  .dashboard-layout {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #f5f7fa, #e4ebf5);
    color: #2d2d2d;
    font-family: "Inter", system-ui, sans-serif;
  }

  /* ======== HEADER ======== */
  .custom-header {
    background: linear-gradient(90deg, #1e293b, #334155, #475569);
    color: #fff !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    padding: 1rem 2rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

    .custom-header h1 {
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: 0.5px;
      margin: 0;
    }

  /* ======== HEADER - AÇÕES ======== */
  .header-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    padding: 0.4rem 0.8rem;
    font-size: 0.95rem;
  }

  .user-icon {
    font-size: 1.2rem;
  }

  .logout-btn {
    background: #ef4444 !important;
    border: none !important;
    color: #fff !important;
    font-weight: 600;
    transition: all 0.2s ease;
  }

    .logout-btn:hover {
      background: #dc2626 !important;
      transform: scale(1.05);
    }

  /* ======== MAIN ======== */
  .main-content {
    flex: 1;
    padding: 2rem;
    display: flex;
    justify-content: center;
  }

  .page-wrapper {
    width: 100%;
    max-width: 1200px;
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(10px);
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
    animation: fadeIn 0.5s ease;
  }

  /* ======== UNAUTHORIZED ======== */
  .unauthorized {
    text-align: center;
    color: #b91c1c;
    font-size: 1.2rem;
    padding: 2rem;
    font-weight: 500;
  }

  /* ======== ANIMAÇÃO ======== */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(15px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* ======== RESPONSIVO ======== */
  @media (max-width: 768px) {
    .custom-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.8rem;
    }

    .header-actions {
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    .main-content {
      padding: 1rem;
    }

    .page-wrapper {
      padding: 1.2rem;
    }
  }
</style>
