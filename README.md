# Student SGPA & Photo Viewer

A modern web application for viewing student information, SGPA/CGPA data, and photos. Built with HTML, CSS (Tailwind), and JavaScript.

## Features

- 🔍 **Search by Roll Number or Name**: Find students quickly
- 📊 **SGPA/CGPA Visualization**: Interactive charts showing academic performance
- 📸 **Student Photos**: Direct integration with college ERP system
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Fast Loading**: Optimized for performance

## Technology Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript
- **Charts**: Chart.js for data visualization
- **Fonts**: Google Fonts (Inter)
- **Deployment**: Vercel

## Project Structure

```
├── index.html          # Main application file
├── student.json        # Student data (roll numbers, names, SGPA)
├── vercel.json         # Vercel deployment configuration
└── README.md          # Project documentation
```

## Deployment

This project is configured for deployment on Vercel. The `vercel.json` file includes:

- Static file serving configuration
- Security headers
- Caching rules for the student data
- Route handling

## Data Format

The `student.json` file should contain an array of student objects with the following structure:

```json
[
  {
    "rollNo": "2021MCA001",
    "name": "Student Name",
    "sgpas": {
      "1": "8.5",
      "2": "8.7",
      "3": "9.0"
    }
  }
]
```

## Security Notes

- Student photos are fetched from the college ERP system
- No sensitive data is stored locally
- All external resources use HTTPS
- Security headers are configured for protection

## License

This project is for educational purposes only. 