// 1) Create a Firebase project and register a Web App.
// 2) Paste your Firebase web app config below. Never put service-account keys here.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT_ID.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
};
export const configReady = !Object.values(firebaseConfig).some(v => String(v).startsWith("PASTE_"));