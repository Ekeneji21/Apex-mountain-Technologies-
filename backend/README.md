# Company Backend

This is the backend for the company website. It provides API endpoints for:
- Team member info and profile picture upload
- Contact information management

## Setup

1. Install dependencies:
   ```powershell
   cd backend
   npm install
   ```
2. Start the server:
   ```powershell
   npm start
   ```

## API Endpoints

- `GET /api/team` — Get team members
- `POST /api/team/:name/photo` — Upload profile picture for a member
- `GET /api/contact` — Get contact info
- `POST /api/contact` — Update contact info

Profile pictures are stored in the `uploads` folder.
