# 💌 E-Kad Kahwin Digital - Interactive Wedding Invitation with Firebase

This is a modern, fully-featured, and interactive digital wedding invitation (e-kad kahwin) built with modern web technologies and powered by a serverless Firebase backend. It provides a beautiful user experience for guests and a secure admin panel for the couple to view RSVPs and wishes.

![E-Kad Kahwin Screenshot](httpss://i.imgur.com/your-screenshot.png)
---

## ✨ Features

-   **Interactive Welcome Screen**: A beautiful cover page that prompts guests to open the invitation.
-   **Background Music**: Ambiance music with a play/pause toggle for a better user experience.
-   **Dynamic Countdown Timer**: Real-time countdown to the event date.
-   **Smooth Scroll Animations**: Elegant animations on sections as the user scrolls, powered by AOS.
-   **Real-time Guestbook**: Guests can leave wishes, which appear instantly for everyone to see.
-   **RSVP Submission**: Guests can confirm their attendance and specify the number of pax.
-   **Serverless Backend**: Uses Firebase (Firestore) for a real-time, scalable, and secure backend without managing a server.
-   **Secure Admin Panel**: A separate, password-protected admin page (`admin.html`) to view all guest RSVPs and wishes.
-   **Fully Responsive**: Looks great on all devices, from mobile phones to desktops.

---

## 🛠️ Technology Stack

-   **Frontend**:
    -   ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
    -   ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
    -   ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
    -   ![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)
    -   **AOS (Animate On Scroll)** for scroll animations.

-   **Backend & Cloud**:
    -   ![Firebase](https://img.shields.io/badge/firebase-%23039BE5.svg?style=for-the-badge&logo=firebase&logoColor=white)
        -   **Firestore Database**: For storing RSVPs and guest wishes in real-time.
        -   **Firebase Authentication**: To secure the admin panel.
        -   **Firebase Hosting**: To deploy and host the website.

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   A web browser (e.g., Google Chrome, Firefox).
-   A code editor (e.g., VS Code).
-   A Google account to create a Firebase project.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone [https://github.com/](https://github.com/)[your-github-username]/[your-repo-name].git
    cd [your-repo-name]
    ```

2.  **Set up your Firebase project:**
    -   Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
    -   In your project, go to **Build > Firestore Database** and create a database. Start in **test mode**.
    -   Go to **Build > Authentication**, select the **Sign-in method** tab, and enable **Email/Password** as a provider.
    -   Go to the **Project Overview** and click the **</>** (Web) icon to add a web app.
    -   Copy the `firebaseConfig` object provided.

3.  **Configure the project:**
    -   Open `index.html` and `admin.html` in your code editor.
    -   Find the `<script type="module">` section at the bottom of both files.
    -   Paste your `firebaseConfig` object into the designated area in both files.

    ```javascript
    // Paste your Firebase config object here
    const firebaseConfig = {
      apiKey: "AIza...",
      authDomain: "your-project.firebaseapp.com",
      // ... and so on
    };
    ```

4.  **Run the project locally:**
    -   You can open the `index.html` file directly in your browser.
    -   For the best experience, use a live server extension (like "Live Server" in VS Code) to automatically reload the page when you make changes.

---

## 🔐 Admin Panel

The admin panel allows you to view all the data submitted by your guests.

1.  **Create an Admin User:**
    -   In the Firebase Console, go to **Authentication > Users**.
    -   Click **"Add user"**, provide an email and a password, and create your first admin user.

2.  **Access the Admin Panel:**
    -   Open the `admin.html` file in your browser.
    -   Log in using the email and password you just created.
    -   You will now see two tables: one for RSVPs and another for all the guest wishes.

---

## ☁️ Deployment

This project is perfectly suited for deployment on **Firebase Hosting**.

1.  **Install Firebase Tools:**
    ```sh
    npm install -g firebase-tools
    ```

2.  **Log in and Initialize:**
    ```sh
    firebase login
    firebase init
    ```
    -   When initializing, choose **Hosting**.
    -   Select the Firebase project you created.
    -   Use `.` as your public directory (since `index.html` is in the root).
    -   Configure as a single-page app: **No**.

3.  **Deploy:**
    ```sh
    firebase deploy
    ```
    Firebase will give you a live URL where your e-kad is hosted.

---

## 📂 File Structure
