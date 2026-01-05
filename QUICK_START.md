# Quick Start Guide

## 🚀 Running the Complete Stack

### 1. Setup Environment Variables
```bash
cd Project-N_App
cp .env.example .env
```

### 2. Start Backend Services

**Terminal 1 - N-Backend (Main Backend)**
```bash
cd N-Backend
npm install
npm start
# Runs on http://localhost:5000
```

**Terminal 2 - MVP Backend (Ambulance Service)**
```bash
cd nirveonx-mvp-backend
npm install
node server.js
# Runs on http://localhost:9000
```

**Terminal 3 - MVP Server (MCP Tools) [Optional]**
```bash
cd nirveonx-mvp
npm install
npm start
# Runs on http://localhost:3001
```

### 3. Start Mobile App
```bash
cd Project-N_App
npm install
npm start
```

## 📱 Using the Services

### Authentication Example
```typescript
import { authApi } from '@/services';

const handleLogin = async () => {
  try {
    const { user, token } = await authApi.login(email, password);
    console.log('Logged in as:', user.name);
  } catch (error) {
    console.error('Login failed:', error.message);
  }
};
```

### Ambulance Booking Example
```typescript
import { ambulanceService } from '@/services';

const bookAmbulance = async () => {
  try {
    const booking = await ambulanceService.bookAmbulance({
      name: 'John Doe',
      phoneNumber: '+919876543210',
      city: 'hyderabad',
      userLocation: {
        latitude: 17.4959,
        longitude: 78.3926
      }
    });
    
    if (booking.success) {
      console.log('Ambulance ID:', booking.ambulance?.id);
      console.log('Distance:', booking.distance, 'km');
    }
  } catch (error) {
    console.error('Booking failed:', error.message);
  }
};
```

### Teams Management Example
```typescript
import { mcpService } from '@/services';

const loadTeams = async () => {
  try {
    const teams = await mcpService.getTeams();
    console.log('Teams:', teams);
  } catch (error) {
    console.error('Failed to load teams:', error.message);
  }
};
```

### Using React Hooks
```typescript
import { useQuery, useMutation } from '@/hooks/useApi';
import { mcpService, authApi } from '@/services';

function MyComponent() {
  const { data: teams, loading, error, refetch } = useQuery(
    () => mcpService.getTeams()
  );

  const { mutate: login, isLoading } = useMutation(
    ({ email, password }) => authApi.login(email, password),
    {
      onSuccess: (data) => {
        console.log('Login successful!', data);
      },
      onError: (error) => {
        console.error('Login failed:', error);
      }
    }
  );

  return (
    // Your component JSX
  );
}
```

## 🔧 Configuration

The app uses environment-based configuration:

**Development** (default)
- N-Backend: `http://localhost:5000`
- MVP Backend: `http://localhost:9000`
- MVP Server: `http://localhost:3001`

**Production**
- Set `EXPO_PUBLIC_API_ENV=production` in `.env`
- Update URLs in `constants/api.ts`

## 📦 Services Overview

| Service | Backend | Purpose |
|---------|---------|---------|
| `authApi` | N-Backend | Login, Signup, Auth |
| `mcpService` | N-Backend | Teams, Companies, Certificates |
| `gameService` | N-Backend | Game stats and scores |
| `ambulanceService` | MVP Backend | Ambulance booking |
| `chatApi` | MVP Backend | Chat and messaging |

## ✅ Health Check

Verify backends are running:

```bash
# N-Backend
curl http://localhost:5000/auth/login

# MVP Backend
curl http://localhost:9000/

# Check app connection
# The app will automatically connect when started
```

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Kill process on port
lsof -ti:5000 | xargs kill -9
lsof -ti:9000 | xargs kill -9
```

**Module not found?**
```bash
cd Project-N_App
rm -rf node_modules
npm install
```

**CORS errors?**
- Check backend CORS configuration
- N-Backend already has CORS enabled
- MVP Backend has CORS enabled

---

You're all set! 🎉
