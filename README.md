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

## 👩‍💻 Developer

**Tejasva Jain**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/Tejasva26

---

*Built as an independent project with AI-assisted development, followed by manual review, corrections, and improvements.*