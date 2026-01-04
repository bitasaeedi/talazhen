# Micro Frontend ERP System Setup

This project implements a micro frontend architecture where the ERP Panel serves as the core application with login and dashboard functionality, while HR and Accounting are separate micro frontends that load completely when accessed.

## Architecture Overview

- **ERP Panel (Core)**: Port 5000 - Contains login, dashboard, and micro frontend loader
- **HR App**: Port 5001 - Human Resources micro frontend
- **Accounting App**: Port 5002 - Accounting micro frontend

## How It Works

1. **Login & Dashboard**: Users first login to the ERP Panel and see the dashboard
2. **Micro Frontend Loading**: When clicking on HR or Accounting, the entire micro frontend loads in full-screen mode
3. **Complete Replacement**: The micro frontend completely replaces the ERP Panel UI (no sidebar, no ERP Panel menu)
4. **Return to Dashboard**: Users can return to the dashboard using the back button

## Key Features

- ✅ Module Federation configuration for all apps
- ✅ Dynamic micro frontend loading
- ✅ Full-screen micro frontend display
- ✅ Seamless navigation between core and micro apps
- ✅ Error handling for failed micro frontend loads
- ✅ Persian/Farsi UI support

## Starting the Applications

### Option 1: Using Batch Script (Windows)
```bash
start-micro-frontends.bat
```

### Option 2: Using PowerShell Script (Windows)
```powershell
.\start-micro-frontends.ps1
```

### Option 3: Manual Start
Open three separate terminals and run:

```bash
# Terminal 1 - ERP Panel (Core)
cd "ERP panel"
npm run dev

# Terminal 2 - HR App
cd HR
npm run dev

# Terminal 3 - Accounting App
cd Accounting
npm run dev
```

## Access URLs

- **ERP Panel (Core)**: http://localhost:5000
- **HR App**: http://localhost:5001
- **Accounting App**: http://localhost:5002

## Dashboard Cards

The dashboard includes the following modules:

- **خانه و داشبورد مدیریتی** (Home & Management Dashboard) - Core ERP Panel
- **مالی و حسابداری** (Accounting) - Micro Frontend
- **فروش** (Sales) - Core ERP Panel
- **ماژول جامع خرید** (Purchase Module) - Core ERP Panel
- **ماژول انبار و عملیاتی** (Warehouse & Operations) - Core ERP Panel
- **CRM** - Core ERP Panel
- **منابع انسانی** (Human Resources) - Micro Frontend
- **مدیریت پروژه و وظایف** (Project Management) - Core ERP Panel

## Technical Implementation

### Core Components

1. **MicroFrontend.tsx**: Handles dynamic loading of remote modules
2. **MicroFrontendLoader.tsx**: Full-screen loader with header and back button
3. **MicroFrontendContext.tsx**: Context for managing micro frontend state
4. **Dashboard.tsx**: Updated to handle micro frontend loading

### Module Federation Configuration

Each app is configured with:
- **ERP Panel**: Host application with remotes for HR and Accounting
- **HR App**: Remote application exposing its App component
- **Accounting App**: Remote application exposing its App component

### File Structure

```
ERP panel/
├── src/
│   ├── components/shared/
│   │   ├── MicroFrontend.tsx
│   │   └── MicroFrontendLoader.tsx
│   ├── contexts/
│   │   └── MicroFrontendContext.tsx
│   ├── views/
│   │   └── Dashboard.tsx (updated)
│   └── App.tsx (updated)
├── vite.config.ts (updated)
└── package.json

HR/
├── src/App.tsx
├── vite.config.ts (configured as remote)
└── package.json

Accounting/
├── src/App.tsx
├── vite.config.ts (configured as remote)
└── package.json
```

## Development Notes

- All applications use React 19 and Vite
- Module Federation is handled by `@originjs/vite-plugin-federation`
- Shared dependencies include React and ReactDOM
- The system supports both React 18 and React 19 rendering methods
- Error handling includes fallbacks for failed micro frontend loads

## Troubleshooting

1. **Port Conflicts**: Ensure ports 5000, 5001, and 5002 are available
2. **CORS Issues**: The applications are configured to handle cross-origin requests
3. **Module Loading**: Check browser console for any module federation errors
4. **Network Issues**: Ensure all applications are running before accessing the dashboard

## Next Steps

To add more micro frontends:
1. Create a new application with Module Federation configuration
2. Add the remote configuration to ERP Panel's vite.config.ts
3. Add a new card to the dashboard with `isMicroApp: true`
4. Configure the microApp object with the correct name, host, and module
