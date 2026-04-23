# Rekall

A powerful minimalist flashcard application for effective learning and memory retention. Create, organize, and study flashcards to enhance your learning experience.

## Project Structure

The project consists of two main components:

- **Backend**: Express REST API with TypeScript and PostgreSQL database
- **Frontend**: React application with TypeScript and SCSS

## Installation and Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Build and start the backend server:

```bash
npm start
```

Alternatively, you can start the server with database refresh (this will reset the database):

```bash
npm run start:refreshDb
```

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the frontend directory with the following variables:

```
VITE_API_URL=http://localhost:3000/api
```

4. Start the development server:

```bash
npm run dev
```

For network access (to test on other devices):

```bash
npm run dev:host
```

5. To build for production:

```bash
npm run build
```

## Legal

### Source Code License
This project is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0) - see the [LICENSE](LICENSE) file for details.

### Hosted Service
If you are using the officially hosted version of Rekall provided by the author, the following policies apply to your usage of that service:
- [Privacy Policy](PRIVACY.md)
- [Terms of Service](TERMS.md)

*(Note: If you self-host this application, these documents do not apply to your instance. You are responsible for providing your own legal documents for your users.)*

Copyright © 2026 Vojtěch Habeš
