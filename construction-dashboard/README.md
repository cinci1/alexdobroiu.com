# Construction Company Dashboard

A comprehensive, modern dashboard built for construction companies to manage projects, equipment, safety, and operations.

## 🏗️ Features

### Dashboard Overview
- **Real-time Metrics**: Active projects, total budget, safety score, and equipment utilization
- **Project Cards**: Visual project status with progress bars, budgets, and timelines
- **Project Timeline**: Chronological view of upcoming milestones and events
- **Safety Alerts**: Critical safety notifications and compliance tracking
- **Equipment Status**: Real-time equipment utilization and maintenance schedules
- **Progress Charts**: Interactive charts showing project progress and budget allocation

### Project Management
- **Project Portfolio**: Complete view of all construction projects
- **Status Tracking**: On-track, delayed, and at-risk project indicators
- **Search & Filter**: Find projects by name, client, or status
- **Project Details**: Budget, timeline, team size, and progress tracking

### Equipment Management
- **Equipment Inventory**: Track all construction equipment and machinery
- **Utilization Monitoring**: Real-time equipment usage rates
- **Maintenance Scheduling**: Automated maintenance reminders and tracking
- **Status Indicators**: Operational, maintenance, and idle status tracking
- **Fuel Level Monitoring**: Track equipment fuel levels and efficiency

### Safety Management
- **Incident Reporting**: Track safety incidents, inspections, and training
- **Severity Classification**: High, medium, and low severity incident tracking
- **Safety Metrics**: Safety score calculation and compliance monitoring
- **Action Tracking**: Document actions taken for each safety event
- **Training Management**: Schedule and track safety training sessions

### Reports & Analytics
- **Project Progress Reports**: Detailed project completion analysis
- **Safety Performance**: Comprehensive safety metrics and trends
- **Equipment Utilization**: Equipment usage and efficiency reports
- **Budget Analysis**: Financial performance and cost tracking
- **Interactive Charts**: Line charts, pie charts, and data tables
- **Export Functionality**: Download reports in various formats

## 🚀 Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Custom CSS with modern design system
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React hooks and local state

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd construction-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🎨 Design Features

### Modern UI/UX
- **Clean Interface**: Minimalist design with focus on functionality
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Color-coded Status**: Intuitive color system for project and equipment status
- **Interactive Elements**: Hover effects and smooth transitions
- **Professional Typography**: Clean, readable fonts and spacing

### Construction-Specific Design
- **Industry Colors**: Professional blue and green color scheme
- **Construction Icons**: Relevant icons for equipment, safety, and projects
- **Status Indicators**: Clear visual indicators for project health
- **Data Visualization**: Charts and graphs optimized for construction metrics

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layout with collapsible sidebar
- **Mobile**: Touch-friendly interface with mobile-optimized navigation

## 🔧 Customization

### Adding New Projects
1. Navigate to the Projects page
2. Click "New Project" button
3. Fill in project details
4. Project will appear in the dashboard

### Managing Equipment
1. Go to Equipment page
2. Add new equipment with details
3. Track utilization and maintenance
4. Monitor fuel levels and status

### Safety Reporting
1. Access Safety page
2. Report new incidents or inspections
3. Track safety metrics
4. Schedule training sessions

## 📊 Data Management

The dashboard uses mock data for demonstration purposes. In a production environment, you would:

1. **Connect to Backend API**: Replace mock data with real API calls
2. **Database Integration**: Connect to your construction management database
3. **Real-time Updates**: Implement WebSocket connections for live data
4. **User Authentication**: Add login and user management
5. **Data Persistence**: Save user preferences and settings

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deploy to Static Hosting
The built files in the `dist` folder can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3
- GitHub Pages

### Environment Configuration
Create a `.env` file for environment-specific configurations:
```env
VITE_API_URL=your-api-url
VITE_APP_NAME=Construction Dashboard
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time Collaboration**: Multi-user editing and commenting
- **Mobile App**: Native mobile application
- **Advanced Analytics**: Machine learning insights
- **Integration**: Connect with existing construction software
- **Notifications**: Push notifications for critical events
- **Document Management**: File upload and document tracking
- **Time Tracking**: Worker time and attendance management
- **Cost Estimation**: Automated cost calculation and budgeting

---

Built with ❤️ for the construction industry