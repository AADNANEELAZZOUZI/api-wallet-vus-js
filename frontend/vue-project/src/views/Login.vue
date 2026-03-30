<script setup>
import { reactive } from "vue";
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();

const form = reactive({
  email: "",
  password: ""
});

const submit = async () => {
  await auth.login(form);
};
</script>

<template>
  <div class="login-page" style="max-width:400px;margin:auto;padding:2rem">
    <h2>Connexion</h2>
    <form @submit.prevent="submit">
      <div>
        <label>Email:</label>
        <input v-model="form.email" type="email" required />
      </div>
      <div>
        <label>Mot de passe:</label>
        <input v-model="form.password" type="password" required />
      </div>
      <button type="submit">Se connecter</button>
    </form>
    <p>Pas de compte ? <router-link to="/register">Inscription</router-link></p>
  </div>
</template>