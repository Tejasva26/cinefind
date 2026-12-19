# 🎬 CineFind — Discover Your Next Favorite Movie

**CineFind** is a cinematic movie discovery web application that allows users to search for movies and TV series, explore results, and save their favorite titles in a personal collection.

Built with **Next.js, React, TypeScript, Firebase, and the OMDb API**, CineFind combines a responsive interface with authentication and real-time movie discovery.

🌐 **Live Demo:** https://cinefind-sable.vercel.app

📂 **GitHub Repository:** https://github.com/Tejasva26/cinefind

---

## ✨ Features

- **Movie Search:** Search for movies and TV series using the OMDb API.
- **Automatic Live Search:** Results update automatically as users type, with a short debounce to reduce unnecessary API requests.
- **Movie Suggestions:** View matching movie suggestions directly below the search bar.
- **Movie Posters:** Browse search results with their available posters and details.
- **User Authentication:** Register and log in using Firebase Authentication.
- **Personal Favorites:** Save and remove favorite movies.
- **Cloud Storage:** Store each user's favorites in Cloud Firestore.
- **Protected User Experience:** Authentication is required to access personal favorites.
- **Animated Background:** Cinematic floating movie titles create a movie-inspired visual experience.
- **Responsive Interface:** Designed to provide a smooth experience across different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Application framework and routing |
| React | Component-based user interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive design |
| OMDb API | Movie and series data |
| Firebase Authentication | User registration and login |
| Cloud Firestore | Storing user favorites |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control and source code management |

## 🔍 How CineFind Works

1. Open the live application.
2. Enter a movie or series title in the search bar.
3. Start typing at least three characters to trigger automatic search.
4. Browse the matching results and suggestions.
5. Sign up or log in to access the favorites functionality.
6. Save movies using the favorite icon.
7. Visit the Favorites section to view your saved collection.
8. Remove saved movies whenever you want.

## 🏗️ Application Architecture

CineFind uses the Next.js App Router architecture.

- **Frontend:** React components and TypeScript manage the user interface and interactions.
- **Routing:** Next.js App Router handles application pages.
- **Movie Data:** The frontend communicates with a server-side API route that handles OMDb requests.
- **Authentication:** Firebase Authentication manages user accounts.
- **Database:** Cloud Firestore stores favorites associated with individual users.
- **Deployment:** Vercel hosts the production application.

The OMDb API key is kept on the server rather than exposed directly in client-side code.

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Tejasva26/cinefind.git
```

### 2. Open the project directory

```bash
cd cinefind
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add:

```env
OMDB_API_KEY=your_omdb_api_key

NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
```

Replace the placeholder values with your own OMDb and Firebase configuration.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 6. Create a production build

```bash
npm run build
```

**Note:** Firebase Authentication and Firestore must be configured in your Firebase project. Never commit your actual `.env.local` secrets to GitHub.

## 🤖 AI-Assisted Development

AI tools were used as development assistants throughout the project to support implementation, debugging, code review, and architectural improvements.

### Example AI Prompts

- "Help me migrate my existing React and Vite application to Next.js App Router while preserving its existing features."
- "Implement automatic movie search with a debounce so results update as the user types."
- "Help me integrate Firebase Authentication and Cloud Firestore for user-specific favorites."
- "Review the application architecture and help resolve build and deployment issues."
- "Improve the search suggestions and maintain a consistent user experience."

AI-generated suggestions were reviewed, tested, and refined during development.

## 🧑‍💻 Manual Improvements & Refinements

The project also involved manual development, testing, and refinement, including:

- Migrating the application from Vite to Next.js App Router.
- Reviewing and correcting application routing.
- Configuring the OMDb API through a server-side endpoint.
- Setting up Firebase environment variables and authentication.
- Refining the movie search experience and automatic search behavior.
- Improving the visual distribution and animation of floating movie titles.
- Testing production builds and resolving deployment issues.
- Verifying the deployed application on Vercel.

## 👨‍💻 Developer

**Tejasva Jain**

B.Tech — Computer Science and Engineering

GitHub: [Tejasva26](https://github.com/Tejasva26)

---

*Built as an independent project with AI-assisted development, hands-on implementation, testing, manual review, and continuous refinement.*
