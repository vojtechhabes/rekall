# Flashcards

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

3. Optionally create a `.env` file in the backend directory with the following variables (it will use default values otherwise):

```
# Server configuration
PORT=3000
NODE_ENV=development

# Database configuration
DB_NAME=flashcards
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASSWORD=your_db_password

# JWT configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRES_IN=30d
```

4. Build and start the backend server:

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

## License

All Rights Reserved © Vojtěch Habeš

This software is proprietary. No part of this software may be reproduced, distributed, or transmitted in any form or by any means, including photocopying, recording, or other electronic or mechanical methods, without the prior written permission of the copyright holder, except in the case of brief quotations embodied in critical reviews and certain other noncommercial uses permitted by copyright law.
