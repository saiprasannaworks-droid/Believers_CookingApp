# Believers Cooking

Believers Cooking is a responsive recipe application built with React, Vite, Tailwind CSS, and TheMealDB API. The application allows users to explore meals, search recipes, apply filters, open full recipe details, and save favorite recipes locally for later access.

This project focuses on building a polished and user-friendly recipe browsing experience while following a clean React project structure and modern frontend development practices.

---

## Project Overview

The main goal of Believers Cooking is to provide a simple and visually refined interface for discovering recipes from a public meals API.

The application includes:
- recipe listing from TheMealDB API
- recipe search functionality
- filtering by category, area, and ingredient
- combined search and filter behavior
- full recipe detail view
- favorites with localStorage persistence
- responsive layout and UI improvements
- visual interaction feedback for favorite actions

The project was designed to stay within the original task scope while improving the user experience with better interaction design, layout consistency, and reusable frontend architecture.

---

## Problem Statement

Users often need a quick way to:
- browse available recipes
- search for a specific meal
- narrow down results using filters
- view full cooking instructions
- save recipes they want to revisit later

Believers Cooking solves this by bringing those features together in a clean single-page frontend application.

---

## Features

### 1. Recipe Listing
- Fetches recipe data from TheMealDB API
- Displays recipe cards in a responsive grid layout
- Shows meal image, recipe name, category, and region
- Supports fast browsing across multiple recipes

### 2. Search Functionality
- Search recipes by meal name or keyword
- Uses debounced input for smoother user interaction
- Works together with filter controls for refined results

### 3. Filtering
Users can filter recipes by:
- category
- region / area
- ingredient

Filter combinations are supported, allowing users to narrow results more accurately.

### 4. Recipe Details Page
Each recipe card opens a dedicated recipe details page that shows:
- recipe image
- recipe title
- category
- area
- tags
- ingredients with measures
- cooking instructions
- source link if available
- YouTube video link if available

### 5. Favorites
- Recipes can be added to favorites
- Recipes can be removed from favorites
- Favorite items are stored in localStorage
- Favorites stay available across refresh sessions
- Favorite actions include visual feedback and motion
- The navigation bar displays the current favorite count

### 6. UI / UX Enhancements
- responsive layout across screen sizes
- sticky navigation bar
- interactive favorite button animation
- toast feedback when favorite state changes
- active filter summary chips
- skeleton loading states
- empty states and error states
- subtle page entry motion
- cleaner card and detail page hierarchy

---

## Tech Stack

The project uses the following technologies:

- **React**
- **Vite**
- **Tailwind CSS**
- **Axios**
- **React Router DOM**
- **Lucide React**
- **TheMealDB API**

---

## API Used

This project uses the public **TheMealDB API**.

Main endpoints used in the application:

- `search.php?s=` → search meals by name
- `lookup.php?i=` → fetch a full recipe by ID
- `list.php?c=list` → list available categories
- `list.php?a=list` → list available areas
- `list.php?i=list` → list available ingredients
- `filter.php?c=` → filter by category
- `filter.php?a=` → filter by area
- `filter.php?i=` → filter by ingredient

API reference:
[https://www.themealdb.com/api.php](https://www.themealdb.com/api.php)

---

## How the Application Works

### Recipe Loading
The application loads a starter recipe collection on the home page using TheMealDB search endpoint.

### Search and Filter Flow
Users can:
- type in the search input
- select category
- select region / area
- select ingredient

The current state is combined to refine visible recipe results.

### Recipe Details Flow
Each recipe card links to a recipe details page using the meal ID from the API.

### Favorites Flow
Users can click the heart icon on a recipe card or on the details page to save or remove a recipe from favorites. Favorite recipes are stored locally in the browser and shown on the Favorites page.

---

## Project Structure

```txt
COOKINGAPP/
├── public/
├── src/
│   ├── api/
│   │   └── mealApi.js
│   ├── components/
│   │   ├── common/
│   │   │   ├── Container.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   ├── FavoriteToast.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── PageShell.jsx
│   │   │   └── RecipeGridSkeleton.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── recipes/
│   │       ├── ActiveFilters.jsx
│   │       ├── FavoriteButton.jsx
│   │       ├── FilterPanel.jsx
│   │       ├── RecipeCard.jsx
│   │       ├── RecipeGrid.jsx
│   │       └── SearchBar.jsx
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   └── useFavorites.js
│   ├── pages/
│   │   ├── FavoritesPage.jsx
│   │   ├── HomePage.jsx
│   │   └── RecipeDetailsPage.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── utils/
│   │   ├── constants.js
│   │   └── helpers.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── package.json
├── README.md
└── vite.config.js

```


## Installation and Setup

1. Clone the repository
git clone <your-repository-url>
2. Enter the project folder
cd COOKINGAPP
3. Install dependencies
npm install
4. Start the development server
npm run dev
5. Open the application

Vite will show a local URL similar to:

http://localhost:5173
Build for Production

### To create a production build:
```bash
npm run build
```
### To preview the production build locally:
```bash
npm run preview
```
## Usage Guide

### Browse Recipes

Open the home page to view the default recipe list.

### Search Recipes

Use the search bar to search by recipe name or keyword.

### Filter Recipes

Use the dropdowns to filter by:

### category
region / area
ingredient
View Details

Click any recipe card to open the full recipe details page.

### Save Favorites

Click the heart icon on:

recipe cards
recipe details page
View Favorites

Open the Favorites page from the navigation bar to see all saved recipes.

## Performance Notes

TheMealDB filter endpoints return preview-level data for filtered results. To improve the browsing experience, the app uses a combination of:

preview rendering for faster visible results
in-memory caching for repeated detail lookups
selective detail hydration when needed
debounced search input for smoother interaction

This helps keep the application more responsive during filtering and searching.

### UI / UX Notes

Believers Cooking was designed with an emphasis on:

clean layout hierarchy
visual clarity
reusable components
responsive behavior
meaningful feedback for user actions
minimal but effective motion
consistent spacing and styling
readable content structure on list and details screens



### Current Implementation Status

recipe listing
recipe details page
search
category filter
area filter
ingredient filter
combined search and filters
favorites with localStorage
responsive layout
loading, empty, and error states
polished favorite interactions
favorites badge in navigation
toast feedback for favorite actions
Pending Outside the Codebase


## Potential future improvements for the project include:

searchable ingredient dropdown
pagination or infinite scrolling
recipe sharing
dark mode
detail page skeleton sections
better caching strategies for large filtered results
backend-based user accounts and cloud-synced favorites
Learning Highlights

## This project helped strengthen understanding of:

React component structure
reusable UI architecture
state management with hooks
route-based page navigation
working with external APIs
localStorage persistence
UI feedback and microinteractions
combining filtering and search behavior
performance improvements through caching and debouncing
Author

## Developed as Believers Cooking recipe application project.

