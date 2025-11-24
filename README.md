# Public Safety Technology Evaluation System (PSTES)

A comprehensive web application for tracking, analyzing, and reporting on public safety technology implementations across various agencies. This system helps researchers and administrators evaluate technology investments, success rates, and adoption patterns.

## Features

- **Dashboard Overview**: Executive summary with key statistics and quick actions
- **Data Management**: 
  - Manual entry of case studies
  - Bulk CSV import for multiple records
  - View and manage existing datasets
- **Analytics & Insights**: 
  - Cost analysis by agency
  - Technology adoption distribution charts
  - Regional filtering and insights
- **Report Generation**: Export comprehensive PDF reports with analysis results
- **Local Storage**: All data persists in browser localStorage (demo mode)

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Data visualization and charts
- **Lucide React** - Icon library
- **Custom CSS** - Styling (no framework dependencies)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pst-evaluation-system
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

### Login

- The application uses demo mode authentication
- Enter any email address to log in
- No password required

### Adding Data

#### Manual Entry
1. Navigate to **Data Management**
2. Fill in the form with:
   - Agency Name
   - Technology Type
   - Cost ($)
   - Duration (months)
   - Region
   - Success Rating (1-10)
3. Click **Add Record**

#### Bulk CSV Import
1. Navigate to **Data Management**
2. Switch to **Bulk Import (CSV)** tab
3. Either:
   - Click **Select CSV File** and choose a CSV file
   - Paste CSV content directly into the textarea
4. Click **Parse & Upload**

### CSV Format

The CSV file should follow this format (no header required):

```
Agency Name,Technology Type,Cost,Duration,Region,Success Rating
NYPD,Body Cam,120000,24,East,8
LAPD,Drone Surveillance,185000,18,West,7
Chicago PD,Body Cam,250000,36,Central,7
```

**Fields:**
- **Agency Name**: Name of the agency (required)
- **Technology Type**: One of: Drone Surveillance, Body Cam, AI Analytics, Cybersecurity, Radio Systems
- **Cost**: Numeric value in dollars (required, must be > 0)
- **Duration**: Number of months (optional, defaults to 0)
- **Region**: One of: North, South, East, West, Central (optional, defaults to "Other")
- **Success Rating**: Number between 1-10 (optional, defaults to 5)

**Example CSV file:** See `src/mock-data.csv` for a sample with 10 records.

### Viewing Analytics

1. Navigate to **Analytics**
2. Use the region filter to focus on specific areas
3. View:
   - Cost analysis bar charts by agency
   - Technology adoption pie charts
   - Adoption insights and trends

### Generating Reports

1. Navigate to **Reports**
2. Select which sections to include
3. Click **Generate PDF Report**
4. Use browser print dialog to save as PDF

## Project Structure

```
pst-evaluation-system/
├── public/
│   └── vite.svg          # Favicon
├── src/
│   ├── components/
│   │   ├── AnalyticsView.jsx      # Analytics and charts
│   │   ├── DashboardView.jsx      # Main dashboard
│   │   ├── DataManagementView.jsx # Data entry and management
│   │   ├── LoginScreen.jsx        # Authentication screen
│   │   ├── ReportsView.jsx        # Report generation
│   │   └── Shared.jsx            # Reusable components
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Application styles
│   ├── constants.js               # Constants and seed data
│   ├── index.css                  # Global styles
│   ├── main.jsx                   # Application entry point
│   └── mock-data.csv              # Sample CSV data
├── index.html
├── package.json
└── vite.config.js
```

## Data Storage

The application uses **localStorage** to persist data in the browser. This means:
- Data is stored locally on your machine
- Data persists between browser sessions
- Data is specific to the browser/domain
- Clearing browser data will remove all stored information

**Storage Keys:**
- `pstes_user`: Current user session
- `pstes_data`: All case study records

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development Notes

- The application is built with React 19 and uses functional components with hooks
- All styling is done with custom CSS (no Tailwind or other CSS frameworks)
- Charts are rendered using Recharts library
- Icons are from Lucide React
- The app is fully client-side with no backend dependencies
