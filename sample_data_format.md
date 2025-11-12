# Sample Excel File Format for Seating Plan Generator

## Sheet 1: Student Roll Numbers
Create a sheet named "Sheet1" with the following structure:

| Column A (Optional) | Column B (Required) | Column C (Optional) | Column D (Optional) | Column E (Optional) |
|---------------------|---------------------|---------------------|---------------------|---------------------|
| S.No                | Roll Number/HTNO    | Name                | Section             | Branch              |
| 1                   | 221FA15001         | John Doe            | A                   | CSE                 |
| 2                   | 221FA15002         | Jane Smith          | A                   | CSE                 |
| 3                   | 221FA15003         | Bob Johnson         | A                   | CSE                 |
| 4                   | 221FA15004         | Alice Williams      | B                   | ECE                 |
| 5                   | 221FA15005         | Charlie Brown       | B                   | ECE                 |
| ...                 | ...                 | ...                 | ...                 | ...                 |

**Important**: 
- Roll numbers MUST be in Column B (index 1)
- The application reads roll numbers from Column B only
- Other columns are optional but recommended for signature list

## Sheet 2: Room Details
Create a sheet named "Sheet2" with the following structure:

| Room Number | Size | Number of Benches |
|-------------|------|-------------------|
| 101         | 5X4  | 20                |
| 102         | 6X3  | 18                |
| 103         | 4X4  | 16                |
| 104         | 5X5  | 25                |
| 105         | 4X3  | 12                |

**Column Descriptions**:
- **Room Number**: Room identifier (e.g., 101, 102, Room A, Lab 1)
- **Size**: Seating arrangement dimensions in format "ROWSxCOLS" (e.g., 5X4 means 5 rows, 4 columns)
- **Number of Benches**: Total number of seats/benches in the room

## Example Data

### Minimal Example (20 students, 2 rooms)

**Sheet 1: Students**
```
A    | B            | C              | D    | E
-----|--------------|----------------|------|-----
1    | 221FA15001  | Student 1      | A    | CSE
2    | 221FA15002  | Student 2      | A    | CSE
3    | 221FA15003  | Student 3      | A    | CSE
...
20   | 221FA15020  | Student 20     | B    | ECE
```

**Sheet 2: Rooms**
```
Room Number | Size | Number of Benches
101         | 3X4  | 12
102         | 2X4  | 8
```

## Output Files Generated

### 1. plan_updated.xlsx
A summary table showing:
- Serial number
- Room number
- Roll number range (e.g., 221FA15001-221FA15012)
- Number of students per room

### 2. seating_arrangement.xlsx
Detailed seating charts with:
- One sheet per room
- College header information
- Exam details (date, time, session)
- Bench-wise seating arrangement
- Row and column layout matching room size

### 3. signature_list.xlsx
Signature collection sheets with:
- College header
- Room-wise student lists
- Columns: S.No, HTNO, Name, Answer Booklet No, Signature
- Space for students to sign

## Creating Your Excel File

### Using Microsoft Excel:
1. Create new Excel workbook (.xlsx)
2. Rename Sheet1 (or keep as is)
3. Add student data in columns A-E (minimum: Column B with roll numbers)
4. Create Sheet2
5. Add room details in columns A-C
6. Save as .xlsx format

### Using Google Sheets:
1. Create new spreadsheet
2. Add student data in first sheet
3. Create second sheet for room details
4. Download as Excel (.xlsx) format

### Important Notes:
- File MUST be .xlsx format (not .xls or .csv)
- Must have exactly 2 sheets
- Roll numbers in Sheet 1, Column B are mandatory
- Room size format must be "ROWSxCOLS" (case insensitive)
- No empty rows between data
