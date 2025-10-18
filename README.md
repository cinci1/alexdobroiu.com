# Construction Company Dashboard

A comprehensive, modern dashboard for construction companies built with React and Vite. This dashboard provides essential tools for managing projects, equipment, workforce, safety, and reporting.

## Features

### 🏗️ **Project Management**
- Track active and completed projects
- Monitor project progress and budgets
- View project timelines and team assignments
- Search and filter projects by status

### 🔧 **Equipment Management**
- Monitor equipment status (operational, maintenance, out-of-service)
- Track equipment usage and maintenance schedules
- View equipment locations and operators
- Manage maintenance records

### 👥 **Workforce Management**
- Manage employee information and certifications
- Track work hours and department assignments
- Monitor training records and compliance
- View contact information and locations

### 🛡️ **Safety Management**
- Report and track safety incidents
- Monitor safety training and certifications
- Track safety metrics and compliance
- Schedule safety inspections

### 📊 **Reports & Analytics**
- Generate comprehensive reports
- Visualize data with interactive charts
- Export reports in multiple formats
- Track key performance indicators

## Technology Stack

- **Frontend**: React 18 with Vite
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Styling**: CSS3 with modern design principles
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd construction-dashboard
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

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx          # Main dashboard overview
│   ├── Projects.jsx           # Project management
│   ├── Equipment.jsx          # Equipment tracking
│   ├── Workforce.jsx          # Employee management
│   ├── Safety.jsx             # Safety incident tracking
│   ├── Reports.jsx            # Analytics and reporting
│   ├── Header.jsx             # Top navigation
│   ├── Sidebar.jsx            # Side navigation
│   └── *.css                  # Component styles
├── App.jsx                    # Main application component
├── App.css                    # Global application styles
├── main.jsx                   # Application entry point
└── index.css                  # Base styles
```

## Key Features

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Collapsible sidebar for mobile devices
- Touch-friendly interface

### Modern UI/UX
- Clean, professional design
- Consistent color scheme
- Intuitive navigation
- Interactive charts and visualizations

### Data Visualization
- Line charts for trends
- Bar charts for comparisons
- Pie charts for distributions
- Real-time data updates

## Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Add the component to the sidebar navigation
3. Update the routing logic in `App.jsx`

### Styling
- Modify CSS files in each component directory
- Global styles can be updated in `src/index.css`
- Color scheme can be customized using CSS variables

### Data Integration
- Replace sample data with real API calls
- Add data fetching logic to components
- Implement state management as needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.