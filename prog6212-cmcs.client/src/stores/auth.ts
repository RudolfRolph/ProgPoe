
import { defineStore } from "pinia";
import { useApi } from "@/composables/useApi";
import router from "@/router";




export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: "" as string,
    user: null ,
  }),

  actions: {
    async login(email: string, password: string) {
      const api = useApi();
    
        const response = await api("/auth/login", {
          method: "POST",
          body: { email, password },
        });

        this.token = response.token;
        this.user = response.user;

        useToast().add({
          title: "Welcome back!",
          description: `Logged in successfully`,
          color: "success",
        });

        router.push("/");
   
    },

    logout() {
      this.$reset();
      useToast().add({
        title: "Logged out",
        description: "logged out successfully.",
      });
      router.push("/login");
    },
  },

  persist: true,
});
