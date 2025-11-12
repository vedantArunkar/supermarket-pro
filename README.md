# SuperMarket Pro - Indian Retail Management System

🏪 A comprehensive supermarket management system built with React.js, designed specifically for Indian retail standards with authentication system and complete POS functionality.

## 🚀 Features

### 🔐 Authentication System
- **Login/Signup System** with strong password validation
- **User Account Management** with secure password requirements
- **Role-based Access** (Admin, Staff Member)
- **Demo Credentials** for testing

### 🏪 Core Modules
- **Dashboard** - Real-time business metrics and analytics
- **Point of Sale (POS)** - Complete billing and payment processing
- **Inventory Management** - Product catalog with CRUD operations
- **Sales Reporting** - Transaction history and revenue analytics
- **Customer Management** - Customer database and purchase tracking
- **Settings** - System configuration

### 🇮🇳 Indian Market Features
- **₹ Rupee Currency** - All pricing in Indian Rupees
- **Indian Product Names** - Authentic Indian brands (Amul, Tata, Britannia)
- **Local Context** - Indian names, phone numbers, and suppliers
- **Indian Date Format** - DD-MM-YYYY format

### 💻 Technical Features
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Updates** - Inventory updates after each sale
- **Search & Filter** - Advanced product and customer search
- **Data Validation** - Comprehensive form validation
- **Modern UI** - Clean, professional interface with Tailwind CSS

## 🛠️ Technology Stack

- **Frontend**: React 18.x
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Webpack 5
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 14.x or higher)
- **npm** (version 6.x or higher)
- **Git** (for cloning the repository)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/supermarket-management-system.git
cd supermarket-management-system
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
supermarket-management-system/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   └── index.js
├── package.json
├── webpack.config.js
├── tailwind.config.js
├── README.md
└── .gitignore
```

## 🔑 Demo Credentials

### Admin Account
- **Username**: `admin`
- **Password**: `Admin@123`

### Creating New Account
When signing up, password must contain:
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

## 🎯 How to Use

### 1. Authentication
- Start with the login screen
- Use demo credentials or create a new account
- All new accounts are created with "Staff Member" role

### 2. Dashboard
- View real-time business metrics
- Monitor low stock items
- Check recent transactions
- Track daily performance

### 3. Point of Sale (POS)
- Search products by name or barcode
- Add items to cart
- Enter customer name (optional)
- Process payments
- Automatic inventory updates

### 4. Inventory Management
- Add new products
- Edit existing products
- Delete products (with confirmation)
- Monitor stock levels
- Color-coded stock alerts

### 5. Sales Reports
- View all transactions
- Export functionality (UI ready)
- Revenue analytics
- Performance metrics

### 6. Customer Management
- View customer database
- Track purchase history
- Customer search functionality
- Contact information management

## 🛍️ Sample Data

### Products Include:
- Coca Cola 330ml - ₹40
- Amul Taza Milk 1L - ₹56
- Tata Tea Premium 1kg - ₹450
- Britannia Good Day Cookies - ₹30
- Fresh Tomatoes 1kg - ₹25

### Sample Customers:
- Rajesh Kumar
- Priya Sharma
- Amit Singh

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop** (1024px and above)
- **Tablet** (768px - 1023px)
- **Mobile** (320px - 767px)

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests (if configured)
npm test

# Development server with webpack
npm run dev

# Production build with webpack
npm run build-prod
```

## 🎨 Customization

### Colors
Modify `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: '#3B82F6',  // Blue
  secondary: '#6B7280', // Gray
  success: '#22C55E',   // Green
  warning: '#F59E0B',   // Orange
  danger: '#EF4444'     // Red
}
```

### Branding
- Update company name in `src/App.js`
- Modify the logo in the navigation
- Change the page title in `public/index.html`

## 📚 Learning Objectives

This project demonstrates:
- **React Hooks** (useState, useEffect)
- **Component Architecture**
- **State Management**
- **Form Handling & Validation**
- **Responsive Design**
- **Modern JavaScript (ES6+)**
- **CSS-in-JS with Tailwind**
- **User Authentication Logic**
- **CRUD Operations**

## 🐛 Troubleshooting

### Common Issues:

1. **npm install fails**
   ```bash
   npm cache clean --force
   npm install
   ```

2. **Port 3000 already in use**
   ```bash
   npm start -- --port 3001
   ```

3. **Build fails**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- College: [Your College Name]
- Course: [Your Course]
- Email: [your.email@gmail.com]
- GitHub: [@your-username](https://github.com/your-username)

## 🙏 Acknowledgments

- **Lucide React** for beautiful icons
- **Tailwind CSS** for utility-first CSS framework
- **React Team** for the amazing framework
- **College Faculty** for project guidance

## 📞 Support

For any questions or issues:
1. Check the troubleshooting section
2. Open an issue on GitHub
3. Contact the author via email

---

**Made with ❤️ for college project | SuperMarket Pro - Indian Retail Management System**