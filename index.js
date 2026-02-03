import puppeteer from "puppeteer";

async function run() {
  const browser = await puppeteer.launch({
    headless: "new", // หรือ true ก็ได้
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--no-zygote",
      "--single-process",
    ],
  });

  const page = await browser.newPage();

  // Anti-detect basic: spoof UA + viewport + hide webdriver
  await page.setUserAgent(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1"
  );
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
  });

  await page.goto("https://m.facebook.com/facebook", { waitUntil: "domcontentloaded" });

  const posts = await page.evaluate(() => {
    return Array.from(document.querySelectorAll("div[data-ft]"))
      .slice(0, 5)
      .map((div) => div.innerText.trim())
      .filter(Boolean);
  });

  console.log("Posts:", posts);

  await browser.close();
}

run().catch((err) => console.error(err));
