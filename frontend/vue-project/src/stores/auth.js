import { defineStore } from "pinia";
import api from "../api/axios";
import router from "../router";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null
  }),

  actions: {
    async register(data){
      try {
        await api.post("/register", data);
        alert("Inscription réussie ! Connectez-vous.");
        router.push("/login");
      } catch (error) {
        alert(error.response.data.message || "Erreur inscription");
      }
    },

    async login(data){
      try {
        const res = await api.post("/login", data);
        this.token = res.data.token;
        localStorage.setItem("token", this.token);
        await this.getUser();
        router.push("/");
      } catch (error) {
        alert(error.response.data.message || "Email ou mot de passe incorrect");
      }
    },

    async getUser(){
      if(!this.token) return;
      try {
        const res = await api.get("/user");
        this.user = res.data;
      } catch (error) {
        console.log(error);
        this.logout();
      }
    },

    async logout(){
      try {
        await api.post("/logout");
      } catch (error) {
        console.log(error);
      }
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      router.push("/login");
    }
  }
});