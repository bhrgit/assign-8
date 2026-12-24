# Bondhon Dhaka

Bondhon Dhaka is a community-service platform that helps people discover, organize, and join social service initiatives across Dhaka.

## Live Website

[Visit Bondhon Dhaka](https://assign-8-pmjnch7mc-self-0993.vercel.app)

## Features

- Browse upcoming community events and view their dates, locations, descriptions, and volunteer information.
- Join an event as a volunteer when signed in.
- Create community events with a category, date, location, image, and volunteer instructions.
- Manage events you created, including updating event details and deleting events.
- Review joined events in a personal schedule.
- Sign up and sign in with email and password, or use Google authentication.
- Responsive pages for event discovery, event details, account access, and event management.

## Technology

- Next.js and React
- Tailwind CSS
- Better Auth for authentication and sessions
- MongoDB for authentication data
- A separate REST API for event data and volunteer actions

## Getting Started

### Requirements

- Node.js and npm
- A running event API
- A MongoDB database

### Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root and provide the required settings:

   ```env
   BETTER_AUTH_URL=http://localhost:3000
   BETTER_AUTH_SECRET=<your-long-random-secret>
   MONGODB_URI=<your-mongodb-connection-string>
   NEXT_PUBLIC_API_URL=http://localhost:8000
   BETTER_AUTH_GOOGLE_CLIENT_ID=<your-google-oauth-client-id>
   BETTER_AUTH_GOOGLE_SECRET=<your-google-oauth-client-secret>
   ```

   Set `NEXT_PUBLIC_API_URL` to the base URL of your event API. For deployment, use a publicly reachable API URL rather than `localhost`. Configure the Google OAuth values if you want to enable Google sign-in.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Check the project with Biome |

Do not commit `.env.local` or share production secrets.
