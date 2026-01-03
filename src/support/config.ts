import { LaunchOptions } from "playwright";

export const playwrightConfig = {
  browser: process.env.BROWSER ?? "chromium",
};

export const launchOptions: LaunchOptions = {
  slowMo: 0,
  headless: false,
  tracesDir: "/reports",
};

interface EnvVariables {
  pwVideo?: string;
  browser?: string;
  useAllure?: string;
}

export const envVariables: EnvVariables = {
  pwVideo: process.env.PWVIDEO,
  browser: process.env.BROWSER,
  useAllure: process.env.USE_ALLURE,
};
