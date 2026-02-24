import dotenv from 'dotenv';
dotenv.config();

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  debug: true,
  runtimeConfig: {
    // server-only keys
    // secretKey: process.env.SECRET_KEY,

    // public keys exposed to client
    public: {
      MY_VAR: process.env.MY_VAR || ''
    }
  }
})
