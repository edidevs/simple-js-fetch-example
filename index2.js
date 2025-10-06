const fetch = require("node-fetch");
const { HttpsProxyAgent } = require("https-proxy-agent"); // correct import

const url = "https://api.ipify.org?format=json"; // API that returns your IP
const proxyHost = "HOST";
const proxyPort = "port";
const username = "username";
const password = "password";

const proxyUrl = `http://${username}:${password}@${proxyHost}:${proxyPort}`;
const agent = new HttpsProxyAgent(proxyUrl); // correct instantiation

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
    console.log("Headers:", Object.fromEntries(res.headers.entries()));
    const text = await res.text();
    console.log("Response Body:", text);
  })
  .catch((err) => {
    console.error("Fetch Error:", err.message);
  });
