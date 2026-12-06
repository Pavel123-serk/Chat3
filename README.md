# RoboChat deployment package

This folder is arranged for a Render Node.js Web Service.

## Render settings
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Root directory: leave blank

## Important
The SQLite database is created automatically as `chat.db` next to `database.js`.
Render's free web service filesystem is ephemeral, so the database and its users/messages can be lost when the service restarts or redeploys. This package intentionally does not include the local `chat.db` file. Use a persistent database service for data that must survive restarts.
