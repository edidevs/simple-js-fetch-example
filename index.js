const fetch = require("node-fetch");
const { HttpsProxyAgent } = require("https-proxy-agent");

const url = "https://api.ipify.org?format=json"; //  API that returns your IP
const proxyHost = "host";
const proxyPort = "port";
const username = "username";
const password = "password";

const proxyUrl = `http://${username}:${password}@${proxyHost}:${proxyPort}`;
const agent = new HttpsProxyAgent(proxyUrl);

fetch(url, {
  method: "GET",
  headers: {
    "Proxy-Authorization":
      "Basic " + Buffer.from(`${username}:${password}`).toString("base64"),
  },
  agent,
})
  .then(async (res) => {
    console.log("Status:", res.status);

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();
    console.log("Your current IP through proxy:", data.ip);
  })
  .catch((err) => {
    console.error("Fetch Error:", err.message);
  });
