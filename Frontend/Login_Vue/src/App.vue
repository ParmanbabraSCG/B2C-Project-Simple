<script setup>
import { ref, onMounted, computed } from 'vue';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfigAd, msalConfigB2c, loginRequestAd, loginRequestB2c } from './authConfig';

const msalInstance = ref(null);
const accounts = ref([]);
const isAuthenticated = computed(() => accounts.value.length > 0);
const name = computed(() => {
  if (isAuthenticated.value) {
    return accounts.value[0].name;
  }
  return '';
});

const handleLogin = (authType) => {
  const config = authType === 'ad' ? msalConfigAd : msalConfigB2c;
  const loginRequest = authType === 'ad' ? loginRequestAd : loginRequestB2c;
  
  const instance = new PublicClientApplication(config);
  window.sessionStorage.setItem("authType", authType);

  instance.loginPopup(loginRequest)
    .then(response => {
      msalInstance.value = instance;
      accounts.value = instance.getAllAccounts();
    })
    .catch(e => {
      console.error(e);
    });
};

const handleLogout = () => {
  if (msalInstance.value) {
    msalInstance.value.logoutPopup({
      postLogoutRedirectUri: "/",
      mainWindowRedirectUri: "/",
    });
    window.sessionStorage.removeItem("authType");
    msalInstance.value = null;
    accounts.value = [];
  }
};

onMounted(() => {
  const authType = window.sessionStorage.getItem("authType");
  if (authType) {
    const config = authType === 'ad' ? msalConfigAd : msalConfigB2c;
    const instance = new PublicClientApplication(config);
    const currentAccounts = instance.getAllAccounts();
    if (currentAccounts.length > 0) {
      msalInstance.value = instance;
      accounts.value = currentAccounts;
    }
  }
});

</script>

<template>
  <div id="app" class="app-container">
    <div v-if="!isAuthenticated" class="login-container">
      <header class="app-header">
        <p>Please sign-in.</p>
        <button @click="handleLogin('ad')">Login with AD</button>
        <button @click="handleLogin('b2c')">Login with B2C</button>
      </header>
    </div>
    <div v-else>
        <h5>Welcome {{ name }}</h5>
        <p>You are logged in!</p>
        <button @click="handleLogout">Logout</button>
    </div>
  </div>
</template>

<style>
.app-container {
  text-align: center;
  margin-top: 60px;
}
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin-top: -60px; /* Offset the margin from app-container */
}
.app-header {
  background-color: #f0f0f0;
  padding: 20px;
  border-radius: 10px;
}
button {
    background-color: #42b983;
    color: white;
    border: none;
    padding: 10px 20px;
    margin: 10px;
    font-size: 16px;
    cursor: pointer;
    border-radius: 5px;
}
body {
  background-color: #282c34;
  color: white;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
}
</style>
