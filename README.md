Attendance System - Full
- Admin password: 2530948
- Apps Script URL is embedded in src/api.js (API_BASE)
Google Sheets setup:
- Create sheets named: Employees, Attendance, Absences
- Employees columns: Phone, Password, Name (header row included)
- Attendance columns: Date, Time, Period, Type, Phone, Name, Location, Device, Photo
- Absences columns: Date, Phone, Name, Note
Apps Script should support GET ?sheet=SheetName to return values and POST ?action=... for actions.
