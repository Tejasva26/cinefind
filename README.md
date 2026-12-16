# 🎬 CineFind – Discover Movies Your Way

**CineFind** is a cinematic movie discovery web application that helps users search, explore, and save their favourite movies and series in one place.

## 🌐 Live Demo

**Try CineFind here:** https://cinefind-sable.vercel.app

**GitHub Repository:** https://github.com/Tejasva26/cinefind

## ✨ Features

- **Movie Search:** Search for movies and series by title.
- **Movie Discovery:** Explore movie posters and available movie information.
- **Movie Details:** View information about search results.
- **User Authentication:** Create an account and log in using Firebase Authentication.
- **Personalized Favourites:** Save favourite movies to your account.
- **Remove Favourites:** Add or remove movies from your personal favourites list.
- **Cloud Synchronization:** Favourite movies are stored in Firestore and associated with the logged-in user.
- **Cinematic Interface:** Enjoy a dark-themed interface with floating movie titles and interactive movie cards.

## ⚙️ How CineFind Works

1. Open the live application using the link above.
2. Enter a movie or series name in the search bar.
3. Browse the matching search results and movie posters.
4. Select a movie to explore its available information.
5. Create an account or log in to use the favourites functionality.
6. Add movies to your favourites using the heart icon.
7. Visit the Favourites section to view your saved movies.
8. Remove a movie from your favourites whenever you want.

## 🛠️ Technologies Used

- React
- TypeScript
- Vite
- CSS
- OMDb API
- Firebase Authentication
- Cloud Firestore
- Vercel
- Git and GitHub

## 🔐 Environment Variables

Create a `.env.local` file in the project root and configure the required variables using the placeholders in `.env.example`.

Keep your actual API keys and private credentials out of GitHub.

## 🚀 Run Locally

Clone the repository:

```bash
git clone https://github.com/Tejasva26/cinefind.git
```

Navigate to the project folder:

```bash
cd cinefind
```

Install dependencies:

```bash
npm install
```

Configure the environment variables in `.env.local`, then start the development server:

```bash
npm run dev
```

For the OMDb serverless API function, use Vercel's local development environment:

```bash
vercel dev
```


## 🤖 AI-Assisted Development

AI was used as a development assistant throughout the CineFind project. It helped with planning the application structure, implementing features, understanding code, troubleshooting errors, and improving the overall development workflow.

### 1. Prompts Used During Development

The following are representative prompts from the development process:

**Prompt 1 – Application Planning**

"Help me build a React and TypeScript-based movie discovery application called CineFind. I want a modern dark cinematic interface with movie search, posters, movie information, and a clean user-friendly layout."

**Prompt 2 – Movie Search Integration**

"Help me integrate the OMDb API into my React application so users can search for movies and series by title. Include loading states, error handling, and properly structured TypeScript types."

**Prompt 3 – Firebase Authentication**

"Help me integrate Firebase Authentication with my React application so users can create accounts and log in securely."

**Prompt 4 – Personalized Favourites**

"Implement a favourites feature using Cloud Firestore. Each logged-in user should have their own favourites list. Users should be able to add movies, view saved movies, and remove them. Favourites should remain associated with their account across devices."

**Prompt 5 – User Interface Improvements**

"Improve the cinematic appearance of the application by adding slowly moving background movie titles and a floating hover effect to movie cards. Keep the animation subtle and avoid unnecessary rotation or spinning."

**Prompt 6 – API Security**

"Help me move the OMDb API request to a server-side Vercel API function so that the OMDb API key is not exposed in the frontend code. Update the frontend to communicate with the backend endpoint."

**Prompt 7 – Debugging and Deployment**

"Review the application for build errors, configuration issues, and deployment problems. Help me troubleshoot the issues step by step and prepare the project for deployment on Vercel."

### 2. How AI Assisted Throughout the Implementation

AI assisted in several stages of development:

- **Planning:** Helped break down the application into manageable features and components.
- **Frontend Development:** Assisted with React components, TypeScript types, styling, and UI interactions.
- **API Integration:** Guided the integration of the OMDb API for movie searching.
- **Backend Services:** Assisted with Firebase Authentication, Firestore integration, and the Vercel serverless API endpoint.
- **Debugging:** Helped understand terminal errors, configuration problems, and build issues.
- **Deployment:** Guided the deployment process on Vercel and the uploading of source code to GitHub.
- **Documentation:** Assisted in preparing project documentation and setup instructions.

AI was used as a supporting development tool, while the implementation was reviewed and tested throughout the process.

### 3. Manual Improvements, Corrections and Refinements

After reviewing AI-assisted implementation and testing the application, the following improvements and corrections were made:

1. **Environment Configuration:** Corrected the placement of `.env.local` in the project root and configured environment variables for local development and Vercel deployment.

2. **API Key Protection:** Used a server-side Vercel API endpoint for OMDb requests instead of exposing the OMDb API key directly in frontend code.

3. **Firebase Configuration:** Configured Firebase Authentication and Firestore, including publishing security rules that restrict users to accessing their own favourites.

4. **Favourites Functionality:** Reviewed the required behaviour so users can add and remove favourite movies and access their own saved collection.

5. **UI Refinements:** Refined the floating-title animation and movie-card hover behaviour to maintain a subtle cinematic appearance rather than excessive animations.

6. **Git Configuration:** Updated `.gitignore` to exclude environment secrets, build files, dependencies, and local configuration folders. Also corrected `.env.example` to reflect the server-side OMDb variable.

7. **Testing and Debugging:** Reviewed terminal output, corrected configuration and linting issues, and verified that the production build completed successfully.

These improvements helped make the application more organized, secure, maintainable, and suitable for deployment.

### 4. Project Links

- **Live Application:** https://cinefind-sable.vercel.app
- **GitHub Repository:** https://github.com/Tejasva26/cinefind


## 👩‍💻 Developer

**Tejasva Jain**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/Tejasva26


<!-- deployment test -->
---

*Built as an independent project with AI-assisted development, followed by manual review, corrections, and improvements.*
