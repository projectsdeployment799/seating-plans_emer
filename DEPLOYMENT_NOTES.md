# Deployment Notes - Seating Plan Generator

## Issue Fixed: API Routing

### Problem
Initial implementation had Flask routes at root path `/` which conflicted with the React frontend routing through Kubernetes ingress.

### Solution
All Flask API endpoints are now prefixed with `/api/` to match the Kubernetes ingress rules:
- ✅ `/api/upload` - Upload and generate seating files
- ✅ `/api/download/<filename>` - Download generated files  
- ✅ `/api/reset` - Clean up files

### Backend Routes (Flask)

```python
GET  /                        # Serves HTML template (for direct Flask access)
POST /api/upload             # Upload Excel file and generate seating documents
GET  /api/download/<filename> # Download generated files
GET  /api/reset              # Clean up uploaded and generated files
```

### Frontend API Calls (React)

```javascript
// Upload
POST ${BACKEND_URL}/api/upload

// Download  
GET ${BACKEND_URL}/api/download/<filename>

// Reset
GET ${BACKEND_URL}/api/reset
```

## Environment Configuration

### Backend (.env)
- Port: 8001 (internal)
- CORS: Enabled for all origins
- Debug: Enabled in development

### Frontend (.env)
- REACT_APP_BACKEND_URL: Points to external preview URL
- Automatically uses `/api` prefix for all backend calls

## Service Architecture

```
User Request → Kubernetes Ingress
    ├─> /api/* → Backend (Flask on port 8001)
    └─> /* → Frontend (React on port 3000)
```

## Testing

### Test Upload Locally
```bash
curl -X POST -F "file=@test_input.xlsx" http://localhost:8001/api/upload
```

### Test Upload via External URL
```bash
curl -X POST -F "file=@test_input.xlsx" https://examgen-app.preview.emergentagent.com/api/upload
```

### Test Download
```bash
curl -O https://examgen-app.preview.emergentagent.com/api/download/plan_updated.xlsx
```

## Dependencies Fixed

### Numpy/Pandas Compatibility
- Issue: Binary incompatibility between numpy 2.3.4 and pandas 2.0.3
- Solution: Downgraded numpy to 1.24.3 for Python 3.11 compatibility
- Current versions:
  - pandas==2.0.3
  - numpy==1.24.3
  - openpyxl==3.1.2
  - Flask==2.3.3
  - flask-cors==4.0.0

## Supervisor Configuration

Backend runs via supervisor with:
```
command=/root/.venv/bin/python server.py
directory=/app/backend
```

## File Structure

```
/app/backend/
├── server.py           # Flask app with /api routes
├── templates/          # HTML templates
├── uploads/           # Temporary upload storage
└── outputs/           # Generated Excel files
```

## Hot Reload

Both Flask and React have hot reload enabled:
- Flask: Debug mode enabled (auto-restarts on code changes)
- React: Webpack dev server (auto-recompiles on changes)

## API Response Format

### Success Response
```json
{
  "success": true,
  "files": {
    "plan": "plan_updated.xlsx",
    "arrangement": "seating_arrangement.xlsx",
    "signature": "signature_list.xlsx"
  }
}
```

### Error Response
```json
{
  "error": "Error message here"
}
```

## Common Issues & Solutions

### 1. "Failed to generate files"
- Check backend logs: `tail -f /var/log/supervisor/backend.err.log`
- Verify Excel file has 2 sheets with correct structure
- Ensure Roll Numbers are in Column B of Sheet 1

### 2. "Cannot POST /"
- Verify using `/api/upload` endpoint (not `/`)
- Check BACKEND_URL includes the domain

### 3. Download not working
- Verify files exist: `ls -la /app/backend/outputs/`
- Check permissions on outputs folder
- Use `/api/download/<filename>` endpoint

## Logs

```bash
# Backend logs
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/backend.err.log

# Frontend logs
tail -f /var/log/supervisor/frontend.out.log

# Restart services
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
sudo supervisorctl restart all
```
