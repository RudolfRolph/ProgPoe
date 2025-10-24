<script setup lang="ts">
  import * as z from "zod";
  import { ref } from "vue";
  import { useAuthStore } from "@/stores/auth";
  import { zodResolver } from "@hookform/resolvers/zod";

  const loading = ref(false);
  const auth = useAuthStore();
  const toast = useToast();

  const form = ref({
    email: "",
    password: "",
  });

  const schema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Must be at least 8 characters"),
  });

  async function onSubmit() {
    const validation = schema.safeParse(form.value);
    if (!validation.success) {
      toast.add({
        title: "Validation Error",
        description: validation.error.errors[0].message,
        color: "red",
      });
      return;
    }

    try {
      loading.value = true;
      await auth.login(form.value.email, form.value.password);
    } catch (err) {
      toast.add({
        title: "Login Failed",
        description: "Invalid credentials or server error.",
        color: "red",
      });
    } finally {
      loading.value = false;
    }
  }
</script>

<template>
  <div class="login-page">
    <div class="background-gradient"></div>

    <div class="login-container">
      <div class="login-card">
        <h1 class="title">Claims System</h1>
        <p class="subtitle">Sign in to continue</p>

        <form class="login-form" @submit.prevent="onSubmit">
          <UFormGroup label="Email" class="form-group">
            <UInput v-model="form.email"
                    type="email"
                    placeholder="Enter your email"
                    icon="i-lucide-mail"
                    size="lg"
                    required />
          </UFormGroup>

          <UFormGroup label="Password" class="form-group">
            <UInput v-model="form.password"
                    type="password"
                    placeholder="Enter your password"
                    icon="i-lucide-lock"
                    size="lg"
                    required />
          </UFormGroup>

          <UButton type="submit"
                   color="primary"
                   variant="solid"
                   size="lg"
                   class="login-btn"
                   :loading="loading"
                   block>
            Login
          </UButton>
        </form>

        <p class="footer-text">
          © {{ new Date().getFullYear() }} Claims Management System
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
  /* ======== ESTRUTURA PRINCIPAL ======== */
  .login-page {
    position: relative;
    width: 100vw;
    height: 100vh;
    font-family: "Inter", system-ui, sans-serif;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* ======== FUNDO ANIMADO ======== */
  .background-gradient {
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(120deg, #1e40af, #3b82f6, #06b6d4);
    background-size: 200% 200%;
    animation: gradientShift 7s ease infinite;
    z-index: 0;
  }

  @keyframes gradientShift {
    0% {
      background-position: 0% 50%;
    }

    50% {
      background-position: 100% 50%;
    }

    100% {
      background-position: 0% 50%;
    }
  }

  /* ======== CARD DE LOGIN ======== */
  .login-container {
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 1.5rem;
  }

  .login-card {
    width: 100%;
    max-width: 420px;
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 18px;
    padding: 2.5rem;
    color: #fff;
    text-align: center;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
    animation: fadeInUp 0.7s ease;
  }

  /* ======== TÍTULOS ======== */
  .title {
    font-size: 1.8rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #fff;
  }

  .subtitle {
    font-size: 1rem;
    opacity: 0.9;
    margin-bottom: 2rem;
  }

  /* ======== FORM ======== */
  .login-form {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
  }

  .form-group label {
    font-weight: 600;
    color: rgba(255, 255, 255, 0.85);
  }

  .login-btn {
    margin-top: 0.5rem;
    border-radius: 10px;
    font-weight: 600;
    font-size: 1rem;
    transition: transform 0.2s ease;
  }

    .login-btn:hover {
      transform: translateY(-2px);
    }

  /* ======== FOOTER ======== */
  .footer-text {
    margin-top: 2rem;
    font-size: 0.85rem;
    opacity: 0.85;
  }

  /* ======== ANIMAÇÃO ======== */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(25px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* ======== RESPONSIVO ======== */
  @media (max-width: 480px) {
    .login-card {
      padding: 1.8rem;
      border-radius: 12px;
    }

    .title {
      font-size: 1.5rem;
    }

    .subtitle {
      font-size: 0.9rem;
    }
  }
</style>
