# SecureX VPN Website v2 — account and admin starter

## What is included
- Premium black/blue responsive marketing home page
- Firebase email/password registration and login
- User dashboard (account profile and plan label)
- Admin dashboard (read-only user list and counts)
- Privacy and Terms starter pages
- Firestore security rules

**Important:** This is a website/account starter, NOT a working VPN. It does not create WireGuard tunnels, route traffic, provide VPN servers, run ads, or collect payments. Do not advertise VPN protection until the VPN infrastructure has been built and tested.

## 1. Put files in your GitHub Pages repository
Upload all files and folders in this package to the ROOT of your existing repository `SecureX-VPN`, preserving the `js` folder. Replace the existing `index.html` and `style.css`. Commit changes. Wait for GitHub Pages deployment.

## 2. Create Firebase project (free tier subject to quotas and terms)
1. Go to https://console.firebase.google.com/ and create a project named SecureX-VPN.
2. Add a Web App (</>) and copy its Firebase config.
3. Open `js/firebase-config.js` and replace the four `PASTE_...` placeholders with the values from Firebase. The Firebase web config is intended for client apps; never paste a service-account/private key here.
4. In Firebase Console > Authentication > Sign-in method, enable Email/Password.
5. In Firebase Console > Firestore Database, create a database.
6. Open Firestore Rules, paste the contents of `firestore.rules`, and Publish.
7. Authentication > Settings > Authorized domains: add `useai87-cyber.github.io` if it is not already listed.

## 3. Create the first admin safely
1. Register your own account through `https://useai87-cyber.github.io/SecureX-VPN/login.html#register`.
2. In Firebase Console > Firestore Database > Data, open `users`.
3. Find the document whose ID is your Firebase Authentication user UID.
4. Change its `role` field from `user` to `admin` using the Firebase Console as project owner.
5. Keep the Firestore rules published. Browser users cannot change their role or plan.

Never share your Firebase password or service account key. Admin page URL:
`https://useai87-cyber.github.io/SecureX-VPN/admin.html`

## 4. Test
- Register a test user.
- Sign out and sign in.
- Open dashboard.html.
- Open admin.html using the admin account.
- A normal user should see Access denied on admin.html.

## 5. Important production work still required
- Add email verification, password reset, abuse protection, monitoring, and a proper support contact.
- Have a security professional review rules and data model.
- Implement admin actions only through trusted server-side code, never by trusting browser fields.
- Add a real payment provider and verify payments server-side before changing a plan.
- Add AdMob only in the Android app and follow Google ad policies; website ads need a separate compliant implementation.
- Draft a complete privacy notice and terms reviewed for your operating locations.
- Build and independently test the WireGuard server and Android VPN integration.
- Follow applicable Indian CERT-In requirements and other laws in each target country.

## Local preview
Because the JavaScript uses ES modules, do not open pages using `file://`. Use GitHub Pages, or run a local static server from this folder (for example VS Code Live Server).
