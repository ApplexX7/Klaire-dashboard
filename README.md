# Klaire - Document Dashboard

A full-stack application for managing and tracking notarized documents with real-time statistics.

## Tech Stack

- **Backend:** NestJS + TypeORM + SQLite
- **Frontend:** React + Vite + TypeScript
- **Styling:** Pure CSS

## Project Structure

```
dashboard/
├── klaire-backend/     # NestJS REST API
├── klaire-frontend/    # React + Vite frontend
├── makefile            # Quick start commands
└── README.md
```

---

## Getting Started

### Option 1: Using Makefile (Recommended)

#### Prerequisites
- Node.js (v18+)
- npm

#### Step 1: Install Dependencies
```bash
make install
```

#### Step 2: Start Both Servers
```bash
make dev
```

This will:
1. Start the backend on `http://localhost:3000`
2. Wait 3 seconds for backend initialization
3. Start the frontend on `http://localhost:5173`

#### Individual Commands
```bash
make backend    # Start only backend
make frontend   # Start only frontend
make clean      # Clean node_modules and dist
make help       # Show all available commands
```

---

### Option 2: Manual Setup (Without Makefile)

#### Step 1: Install Dependencies

**Backend:**
```bash
cd klaire-backend
npm install
```

**Frontend:**
```bash
cd klaire-frontend
npm install
```

#### Step 2: Start Backend

Open a terminal and run:
```bash
cd klaire-backend
npm run start:dev
```

Expected output:
```
🚀 Application is running on: http://localhost:3000
```

#### Step 3: Start Frontend

Open a new terminal and run:
```bash
cd klaire-frontend
npm run dev
```

Expected output:
```
  VITE v7.2.4  ready in 234 ms

  ➜  Local:   http://localhost:5173/
```

#### Step 4: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

---

## Features

### Backend API Endpoints

- **GET** `/documents` - Get all documents (sorted by creation date, newest first)
- **POST** `/documents` - Create a new document
  ```json
  {
    "fileName": "acte_vente.pdf",
    "pageCount": 12,
    "metadata": { "source": "manual" }
  }
  ```
- **PATCH** `/documents/:id` - Update document status
  ```json
  {
    "status": "PROCESSED"
  }
  ```
- **GET** `/documents/stats` - Get statistics (total pages grouped by status)

### Frontend Features

- ✅ Add new documents with file name and page count
- ✅ View all documents in a clean list
- ✅ Change document status (PENDING → PROCESSED → ARCHIVED)
- ✅ Real-time statistics showing total pages per status
- ✅ Responsive design for mobile and desktop

---

## Document Status

- **PENDING** (Yellow) - Document awaiting processing
- **PROCESSED** (Green) - Document has been processed
- **ARCHIVED** (Gray) - Document has been archived

---

## Database

The application uses **SQLite** for data persistence. The database file (`database.sqlite`) is created automatically in the backend folder on first run.

### Reset Database

To start fresh with an empty database:

```bash
# Shutdown servers
pkill -f "node\|npm"

# Delete database
rm klaire-backend/database.sqlite

# Restart with make dev
make dev
```

---

## Troubleshooting

### Port Already in Use

If port 3000 or 5173 is already in use:

```bash
# Kill process on port 3000 (backend)
fuser -k 3000/tcp

# Kill process on port 5173 (frontend)
fuser -k 5173/tcp
```

### CORS Errors

The backend is configured to accept requests from `http://localhost:5173`. If you change the frontend port, update the CORS settings in `klaire-backend/src/main.ts`:

```typescript
app.enableCors({
  origin: 'http://localhost:YOUR_PORT',
  credentials: true,
});
```

### Frontend Not Loading Data

Ensure:
1. Backend is running on `http://localhost:3000`
2. Check browser console for network errors
3. Verify backend is responding: `curl http://localhost:3000/documents`

---

## Development

### Add a New Field to Document Entity

1. Edit `klaire-backend/src/documents/entities/document.entity.ts`
2. Update the DTO in `klaire-backend/src/documents/dto/create-document.dto.ts`
3. Create a migration (or delete database to auto-sync with TypeORM)
4. Update frontend types in `klaire-frontend/src/types/document.ts`

### Build for Production

**Backend:**
```bash
cd klaire-backend
npm run build
npm run start:prod
```

**Frontend:**
```bash
cd klaire-frontend
npm run build
```

Output will be in `klaire-frontend/dist/`

---

## Project Statistics

- **Lines of Code:** ~500 (Frontend) + ~400 (Backend)
- **Components:** 3 (DocumentForm, DocumentList, Statistics)
- **API Endpoints:** 4
- **Database Tables:** 1 (documents)

---

## License

MIT - Feel free to use this project for learning purposes.

---

## Support

For issues or questions, check:
- Terminal output for error messages
- Browser console (F12) for frontend errors
- Backend logs at startup

Happy coding! 🚀
