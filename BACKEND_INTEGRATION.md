# Project-N_App Backend Integration

This app is connected to multiple backend services:

## Backend Architecture

### 1. N-Backend (Port 5000)
Main backend server handling:
- **Authentication** (Login, Signup, OAuth, Password Reset)
- **Teams Management** (Create, Update, Delete teams and members)
- **Company Reviews** (Submit and fetch company reviews)
- **Certificates** (Manage and verify certificates)
- **Games** (Bubble game stats and scores)

**Location**: `/N-Backend/app.js`

### 2. MVP Backend (Port 9000)
Handles AmboRapid ambulance services:
- **Ambulance Booking** (Get ambulances by city)
- **Location Services** (Find nearest ambulance using Haversine formula)

**Location**: `/nirveonx-mvp-backend/server.js`

### 3. MVP Server (Port 3001)
MCP (Model Context Protocol) server with AI tools:
- **AmboRapid Tool** (AI-powered ambulance booking)
- **PharmXPlus Tool** (Pharmacy services - coming soon)
- **FastMediX Tool** (Medical services - coming soon)

**Location**: `/nirveonx-mvp/server/index.js`

## Service Files

### Core Services
- `services/client.ts` - HTTP clients for backend communication
- `services/api.ts` - Main API exports

### Feature Services
- `services/auth/auth.api.ts` - Authentication operations
- `services/ambulanceService.ts` - Ambulance booking and location
- `services/mcpService.ts` - Teams, companies, certificates
- `services/gameService.ts` - Game stats and scoring
- `services/chat/chat.api.ts` - Chat and messaging

### Configuration
- `constants/api.ts` - API endpoints and URLs
- `.env.example` - Environment configuration template

## Usage Examples

### Authentication
```typescript
import { authApi } from '@/services/api';

const response = await authApi.login(email, password);
const user = await authApi.getProfile();
await authApi.logout();
```

### Ambulance Booking
```typescript
import { ambulanceService } from '@/services/api';

const ambulances = await ambulanceService.getAmbulancesByCity('hyderabad');
const booking = await ambulanceService.bookAmbulance({
  name: 'John Doe',
  phoneNumber: '+919876543210',
  city: 'hyderabad',
  userLocation: { latitude: 17.4959, longitude: 78.3926 }
});
```

### Teams Management
```typescript
import { mcpService } from '@/services/api';

const teams = await mcpService.getTeams();
const team = await mcpService.createTeam({ name: 'My Team' });
```

### Game Stats
```typescript
import { gameService } from '@/services/api';

const stats = await gameService.getGameStats();
await gameService.updateBubbleScore(1500, 5);
```

## Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Start the backends:
```bash
# N-Backend
cd N-Backend && npm start

# MVP Backend
cd nirveonx-mvp-backend && node server.js

# MVP Server (MCP)
cd nirveonx-mvp && npm start
```

3. Run the app:
```bash
npm start
```

## API Endpoints

### N-Backend (http://localhost:5000)
- POST `/auth/login` - Login
- POST `/auth/signup` - Signup
- GET `/auth/logout` - Logout
- GET `/auth/profile` - Get user profile
- GET `/teams` - Get all teams
- GET `/companies` - Get all companies
- GET `/games/stats` - Get game statistics

### MVP Backend (http://localhost:9000)
- POST `/get-city-ambulance` - Get ambulances by city

## Environment Variables

```env
EXPO_PUBLIC_API_ENV=development
EXPO_PUBLIC_BACKEND_URL=http://localhost:5000
EXPO_PUBLIC_MVP_BACKEND_URL=http://localhost:9000
EXPO_PUBLIC_MVP_SERVER_URL=http://localhost:3001
```
