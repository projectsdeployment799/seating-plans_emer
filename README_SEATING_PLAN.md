# Seating Plan Generator

A Flask backend + React frontend application for generating examination seating plans, arrangements, and signature lists.

## Features

- **Seating Plan**: Overview of room-wise student distribution
- **Detailed Seating Arrangement**: Room-wise detailed seating charts with bench positions
- **Signature List**: Room-wise student signature sheets for examinations

## Tech Stack

### Backend
- Flask 2.3.3
- pandas 2.0.3
- openpyxl 3.1.2
- Python 3.11

### Frontend
- React 19.0.0
- Tailwind CSS
- Lucide React (icons)
- Axios (API calls)

## Excel File Format

The application expects an Excel file (.xlsx) with **two sheets**:

### Sheet 1: Student Data
Columns:
- Column A: (Optional - S.No)
- Column B: Roll Number/HTNO (Required)
- Column C: Student Name (Optional - for signature list)
- Column D: Section (Optional)
- Column E: Branch (Optional)

### Sheet 2: Room Details
Columns:
- Column A: Room Number
- Column B: Size (Format: "ROWSxCOLS" e.g., "5X4")
- Column C: Number of Benches

Example:
```
Room Number | Size | Number of Benches
101         | 5X4  | 20
102         | 6X3  | 18
103         | 4X4  | 16
```

## API Endpoints

### GET `/`
Returns HTML template (for Flask template rendering)

### POST `/`
Upload Excel file and generate seating documents
- **Content-Type**: multipart/form-data
- **Body**: file (Excel file)
- **Response**: HTML with download links OR JSON with file info

### GET `/download/<filename>`
Download generated files
- **filename**: plan_updated.xlsx | seating_arrangement.xlsx | signature_list.xlsx

### GET `/reset`
Clean up uploaded and generated files

## Running the Application

### Backend (Flask)
```bash
cd /app/backend
python server.py
# Runs on http://0.0.0.0:8001
```

### Frontend (React)
```bash
cd /app/frontend
yarn start
# Runs on http://localhost:3000
```

### Using Supervisor
```bash
# Restart all services
sudo supervisorctl restart all

# Check status
sudo supervisorctl status

# Restart specific service
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
```

## Directory Structure

```
/app/
├── backend/
│   ├── server.py           # Flask application
│   ├── requirements.txt    # Python dependencies
│   ├── templates/          # Flask templates
│   ├── static/            # Static files
│   ├── uploads/           # Temporary upload folder
│   └── outputs/           # Generated Excel files
└── frontend/
    ├── src/
    │   ├── App.js         # Main React component
    │   └── App.css        # Styles
    └── package.json       # Node dependencies
```

## Generated Files

1. **plan_updated.xlsx**: Summary seating plan with room-wise student ranges
2. **seating_arrangement.xlsx**: Detailed bench-wise seating arrangement (multiple sheets per room)
3. **signature_list.xlsx**: Student signature collection sheets for exams

## Usage

1. Prepare your Excel file with student roll numbers and room details
2. Open the React frontend in browser
3. Upload the Excel file
4. Click "Generate" to create seating documents
5. Download the three generated files
6. Use "Reset" to clear and upload a new file

## Notes

- All student roll numbers must be in **Column B (index 1)** of Sheet 1
- Room size format must be "ROWSxCOLS" (e.g., 5X4, 6X3)
- Files are automatically cleaned up on reset
- CORS is enabled for React frontend communication
- Hot reload is enabled in both Flask (debug mode) and React (yarn start)
