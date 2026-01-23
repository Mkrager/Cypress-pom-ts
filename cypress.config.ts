require("dotenv").config();
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL,
    chromeWebSecurity: false,
  },
  env: {
    VALID_USER_LOGIN: process.env.VALID_USER_LOGIN,
    VALID_USER_PASSWORD: process.env.VALID_USER_PASSWORD,
  },
});
