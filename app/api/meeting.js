const fetch = require("node-fetch");

const API_SECRET = "your_api_secret_here";
const API_URL = "https://yourdomain.com/api/v1/meeting";

function getResponse() {
  return fetch(API_URL, {
    method: "POST",
    headers: {
      authorization: API_SECRET,
      "Content-Type": "application/json",
    },
  });
}

getResponse().then(async (res) => {
  console.log("Status code:", res.status);
  const data = await res.json();
  console.log("meeting:", data.meeting);
});
