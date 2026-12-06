# RoboChat - Render deployment

## Render settings
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Root directory: leave blank

This deployment uses Node.js 22 and sqlite3 5.1.7 to avoid the incompatible sqlite3 native binary seen on the previous Render deployment.

Note: Render free instances have an ephemeral filesystem. SQLite data can be lost when the service restarts or is redeployed. Use a persistent database service for production data.
