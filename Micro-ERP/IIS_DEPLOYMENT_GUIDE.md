# IIS Deployment Guide for ERP Micro Frontend System

## Prerequisites

1. **IIS installed** on Windows Server
2. **URL Rewrite Module** installed (download from: https://www.iis.net/downloads/microsoft/url-rewrite)
3. **SSL Certificate** configured for https://zyx.zookaar.com

## Configuration Changes Made

### ✅ Fixed Issues:
1. **HR vite.config.ts**: Added `base: '/hr-remote/'` (was missing)
2. **HR vite.config.ts**: Added `assetsDir: 'assets'` for consistency
3. **ERP Panel**: No changes needed (correctly configured for root deployment)
4. **Accounting**: Already correctly configured

## Build Process

Before deploying, build all three applications:

```powershell
# Build ERP Panel (root application)
cd "ERP panel"
npm run build

# Build Accounting (remote module)
cd ..\Accounting
npm run build

# Build HR (remote module)
cd ..\HR
npm run build
```

## IIS Site Structure

Your IIS site structure should be:

```
C:\inetpub\wwwroot\zyx.zookaar.com\ (or your chosen path)
├── index.html (from ERP panel\build\)
├── assets\ (from ERP panel\build\assets\)
├── web.config (from ERP panel\build\)
├── accounting-remote\
│   ├── index.html (from Accounting\build\)
│   ├── assets\ (from Accounting\build\assets\)
│   └── web.config (from Accounting\build\)
└── hr-remote\
    ├── index.html (from HR\build\)
    ├── assets\ (from HR\build\assets\)
    └── web.config (from HR\build\)
```

## IIS Deployment Steps

### Step 1: Create IIS Application Pool

1. Open **IIS Manager**
2. Right-click **Application Pools** → **Add Application Pool**
3. Name: `ERPAppPool`
4. .NET CLR version: **No Managed Code** (for static files)
5. Managed pipeline mode: **Integrated**
6. Click **OK**

### Step 2: Create IIS Website

1. Right-click **Sites** → **Add Website**
2. **Site name**: `ERP System`
3. **Application pool**: Select `ERPAppPool`
4. **Physical path**: Point to where you'll copy the files (e.g., `C:\inetpub\wwwroot\erp\`)
5. **Binding**:
   - Type: **https**
   - IP address: **All Unassigned** (or your server IP)
   - Port: **443** (or your SSL port)
   - Host name: `zyx.zookaar.com`
   - **SSL certificate**: Select your certificate
6. Click **OK**

### Step 3: Copy Build Files

#### Option A: Manual Copy
1. Copy **ALL files** from `ERP panel\build\` to the website root
2. Copy **ALL files** from `Accounting\build\` to `website-root\accounting-remote\`
3. Copy **ALL files** from `HR\build\` to `website-root\hr-remote\`

#### Option B: Using PowerShell Script
Create a deployment script:

```powershell
# Set variables
$webRoot = "C:\inetpub\wwwroot\erp"
$erpPanelBuild = "D:\ERP\micro ERP\ERP panel\build"
$accountingBuild = "D:\ERP\micro ERP\Accounting\build"
$hrBuild = "D:\ERP\micro ERP\HR\build"

# Copy ERP Panel files
Copy-Item -Path "$erpPanelBuild\*" -Destination $webRoot -Recurse -Force

# Copy Accounting files
New-Item -ItemType Directory -Force -Path "$webRoot\accounting-remote"
Copy-Item -Path "$accountingBuild\*" -Destination "$webRoot\accounting-remote" -Recurse -Force

# Copy HR files
New-Item -ItemType Directory -Force -Path "$webRoot\hr-remote"
Copy-Item -Path "$hrBuild\*" -Destination "$webRoot\hr-remote" -Recurse -Force
```

### Step 4: Verify File Permissions

1. Right-click your website folder → **Properties** → **Security**
2. Ensure **IIS_IUSRS** has **Read & Execute** permissions
3. Click **OK**

### Step 5: Configure URL Rewrite (Already in web.config)

The `web.config` files are already included in each build directory with proper URL rewrite rules for:
- Client-side routing (SPA routing)
- MIME types for JavaScript modules
- CORS headers for Module Federation

### Step 6: Verify Module Federation URLs

Verify that your ERP Panel's `vite.config.ts` has correct remote URLs:
- Accounting: `https://zyx.zookaar.com/accounting-remote/assets/remoteEntry.js`
- HR: `https://zyx.zookaar.com/hr-remote/assets/remoteEntry.js`

These URLs are already correct in your configuration.

## Testing

1. **Test Root Application**:
   - Visit: `https://zyx.zookaar.com/`
   - Should load ERP Panel login/dashboard

2. **Test Accounting Remote**:
   - Visit: `https://zyx.zookaar.com/accounting-remote/`
   - Should load Accounting app
   - Verify: `https://zyx.zookaar.com/accounting-remote/assets/remoteEntry.js` is accessible

3. **Test HR Remote**:
   - Visit: `https://zyx.zookaar.com/hr-remote/`
   - Should load HR app
   - Verify: `https://zyx.zookaar.com/hr-remote/assets/remoteEntry.js` is accessible

4. **Test Module Federation**:
   - Login to ERP Panel
   - Click on Accounting or HR modules
   - Should dynamically load the remote modules

## Troubleshooting

### Issue: 404 errors for client-side routes
**Solution**: Ensure URL Rewrite Module is installed and `web.config` files are in place

### Issue: Module Federation not loading
**Solution**: 
- Check browser console for CORS errors
- Verify `remoteEntry.js` files are accessible
- Check that all `web.config` files have CORS headers

### Issue: Assets not loading
**Solution**:
- Verify `base` paths in vite.config.ts match the folder structure
- Check file permissions on IIS_IUSRS
- Verify MIME types in web.config

### Issue: SSL Certificate errors
**Solution**:
- Ensure certificate is properly bound in IIS
- Check certificate validity
- Verify hostname matches certificate

## Important Notes

1. **Base Paths**: 
   - ERP Panel: No base (root `/`)
   - Accounting: `/accounting-remote/`
   - HR: `/hr-remote/`

2. **Build Output**:
   - All apps build to `build/` directory
   - `web.config` files are included in build directories

3. **HTTPS Required**:
   - Module Federation requires HTTPS in production
   - Ensure all URLs in `vite.config.ts` use `https://`

4. **API Proxy**:
   - The proxy configuration in `vite.config.ts` is only for development
   - For production, configure API reverse proxy in IIS or use direct API URLs

## Next Steps After Deployment

1. **Configure API Endpoints**: Update your application to use production API URLs
2. **Enable Compression**: Configure IIS compression for better performance
3. **Set Up Logging**: Configure IIS logging for monitoring
4. **Security Headers**: Add security headers (CSP, HSTS, etc.) in web.config
5. **Backup Strategy**: Set up regular backups of your deployment

