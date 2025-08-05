# Plant Planner Website

A modern, professional website for Plant Planner - your intelligent gardening companion. Built with Next.js, TypeScript, and Tailwind CSS.

## 🌱 Features

- **Modern Design**: Clean, responsive design with gardening-themed colors
- **Complete Pages**: Homepage, Features, Pricing, About, and Contact pages
- **Admin Dashboard**: Secure content management system
- **Contact Form**: Functional contact form with email integration
- **Authentication**: JWT-based admin authentication
- **Content Management**: JSON-based CMS for easy content updates
- **Mobile Responsive**: Optimized for all devices
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd plant-planner-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update the `.env.local` file with your configuration:
   ```
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ADMIN_EMAIL=hello@plantplanner.com
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000)

## 🔐 Admin Access

### Demo Credentials

- **Email**: `admin@plantplanner.com`
- **Password**: `password123`

### Admin Dashboard

Access the admin dashboard at `/login` and sign in with the credentials above. The admin panel allows you to:

- Edit homepage content (hero, features, benefits)
- Manage feature descriptions and details
- Update pricing tiers and features
- Modify about page content
- Update contact information
- View and manage content in real-time

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (public pages)      # Homepage, features, pricing, about, contact
│   ├── admin/              # Protected admin dashboard
│   ├── api/                # API routes
│   └── login/              # Authentication page
├── components/             # Reusable React components
├── lib/                    # Utility functions and configurations
├── types/                  # TypeScript type definitions
└── data/                   # JSON content and user data
```

## 🎨 Design System

The website uses a carefully crafted design system with:

- **Colors**: Green and earth tones for the gardening theme
- **Typography**: Inter font family for clean readability
- **Components**: Reusable button styles and layouts
- **Responsive**: Mobile-first approach with Tailwind CSS

## 📧 Email Configuration

For production email functionality:

1. **Gmail Setup** (recommended for small scale):
   - Enable 2FA on your Gmail account
   - Generate an App Password
   - Use the App Password in `SMTP_PASS`

2. **Professional Email Service**:
   - Use services like SendGrid, Mailgun, or Amazon SES
   - Update SMTP settings in environment variables

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - automatic deployments on every push

### Other Platforms

The app can be deployed on:
- **Netlify**: Static hosting with serverless functions
- **DigitalOcean**: App Platform for full-stack applications
- **Railway**: Simple deployment with database options
- **Heroku**: Traditional platform-as-a-service

### Environment Variables for Production

Ensure these are set in your deployment platform:

```
JWT_SECRET=<secure-random-string>
SMTP_HOST=<your-smtp-host>
SMTP_PORT=<smtp-port>
SMTP_USER=<your-email>
SMTP_PASS=<your-password-or-api-key>
ADMIN_EMAIL=<admin-email>
NODE_ENV=production
```

## 🔒 Security

- **Authentication**: JWT tokens with secure secret keys
- **Password Hashing**: Bcrypt for secure password storage
- **Route Protection**: Server-side authentication for admin routes
- **Input Validation**: Form validation and sanitization
- **HTTPS**: Enforce HTTPS in production

## 📝 Content Management

Content is stored in JSON files for simplicity and can be easily migrated to a database:

- `src/data/content.json` - Website content
- `src/data/users.json` - Admin users

### Adding New Admin Users

To add new admin users, hash their password and add to `users.json`:

```javascript
const bcrypt = require('bcryptjs');
const hashedPassword = await bcrypt.hash('newpassword', 10);
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for code formatting (recommended)
- **Conventional Commits** for commit messages

## 📱 Features Overview

### Public Pages

1. **Homepage** (`/`)
   - Hero section with call-to-action
   - Feature highlights
   - Benefits section
   - Customer testimonials

2. **Features** (`/features`)
   - Detailed feature explanations
   - Visual demonstrations
   - Feature benefits

3. **Pricing** (`/pricing`)
   - Three-tier pricing structure
   - Feature comparison
   - FAQ section

4. **About** (`/about`)
   - Company mission and story
   - Team information
   - Company values

5. **Contact** (`/contact`)
   - Contact form with validation
   - Company contact information
   - FAQ section

### Admin Features

- **Dashboard**: Overview and quick actions
- **Content Editor**: Edit all page content
- **Real-time Updates**: Changes reflect immediately
- **Mobile Responsive**: Admin panel works on all devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is proprietary software for Plant Planner.

## 🆘 Support

For support and questions:
- Email: hello@plantplanner.com
- Documentation: Check this README
- Issues: Create a GitHub issue

---

**Built with ❤️ for Plant Planner**