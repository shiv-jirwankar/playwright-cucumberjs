import { After, AfterAll, Before, BeforeAll, Status } from "@cucumber/cucumber";
import { envVariables, launchOptions, playwrightConfig } from "./config";
import {
  Browser,
  BrowserContext,
  chromium,
  ConsoleMessage,
  firefox,
  webkit,
} from "playwright";
import { ICustomWorld } from "./custom-world";

export let browser: Browser;
const tracesDir = "traces";

BeforeAll(async function () {
  switch (playwrightConfig.browser) {
    case "chromium":
      browser = await chromium.launch(launchOptions);
      break;
    case "firefox":
      browser = await firefox.launch(launchOptions);
      break;
    case "webkit":
      browser = await webkit.launch(launchOptions);
      break;
    default:
      throw new Error("Invalid browser name provided!!!");
  }
});

Before({ tags: "@debug" }, function () {
  return "skipped";
});

Before({ tags: "@debug" }, function (this: ICustomWorld) {
  this.debug = true;
});

Before(async function (this: ICustomWorld, { pickle }) {
  this.startTime = new Date();
  this.testName = pickle.name.replace(/\W/g, "-");
  this.context = await browser.newContext({
    acceptDownloads: true,
    recordVideo: envVariables.pwVideo ? { dir: "screenshots" } : undefined,
  });
  // start tracing with context in each scenario
  await this.context.tracing.start({ screenshots: true, snapshots: true });
  this.page = await this.context.newPage();
  this.page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "log") {
      this.attach(msg.text());
    }
  });
  this.feature = pickle;
});

After(async function (this: ICustomWorld, { result }) {
  if (result) {
    this.attach(
      `Status: ${result?.status}. Duration:${result.duration?.seconds}s`
    );

    if (result.status !== Status.PASSED) {
      const image = await this.page?.screenshot();

      // Replace : with _ because colons aren't allowed in Windows paths
      const timePart = this.startTime
        ?.toISOString()
        .split(".")[0]
        .replaceAll(":", "_");

      if (image) {
        this.attach(image, "image/png");
      }
      await this.context?.tracing.stop({
        path: `${tracesDir}/${this.testName}-${timePart}trace.zip`,
      });
    }
  }
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async function () {
  await browser.close();
});
