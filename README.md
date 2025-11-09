# V Films - Film Production Website

A responsive single-page web application built with Next.js for showcasing film production services with a fully functional contact form.

## Project Overview

This is a modern web application featuring:
- Responsive design for all devices
- Contact form with API integration
- Form validation
- Smooth animations and transitions
- Clean, professional UI

## Getting Started

### Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Features

- Fully responsive design (mobile, tablet, desktop)
- Contact form with backend API integration
- Form validation (name, email, phone, message)
- Success message on form submission
- Loading states
- Smooth animations and transitions
- Modern, clean UI design

## Sections

1. **Header** - Navigation with smooth scrolling
2. **Hero** - Main introduction section
3. **Stats** - Key metrics
4. **Services** - Film Production, Branding, Art Curation
5. **Contact** - Contact form with validation
6. **Footer** - Company information

## API Integration

**Endpoint**: `https://vernanbackend.ezlab.in/api/contact-us/`  
**Method**: POST

### Request Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "Your message here"
}
```

### Response (200 OK)
```json
{
  "message": "Contact request submitted and email sent successfully",
  "data": {
    "id": 461,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "message": "Your message here",
    "created_at": "2025-11-09T12:30:00.000Z",
    "updated_at": "2025-11-09T12:30:00.000Z"
  }
}
```

## Form Validation

- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Phone**: Required, numeric
- **Message**: Required, 10-1000 characters

The form includes:
- Real-time validation
- Error messages
- Character counter
- Loading states
- Auto-reset after submission

## Tech Stack

- **Next.js** 16.0.0
- **React** 19.2.0
- **Tailwind CSS**
- **React Hook Form**
- **Lucide React** (icons)
- **React Scroll**

## 📁 Project Structure

```
Ez assignment/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.jsx          # API route handler
│   ├── globals.css                # Global styles
│   ├── layout.jsx                 # Root layout
│   └── page.jsx                   # Main page
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── contact.jsx                # Contact section with form
│   ├── contact-form.tsx           # Alternative contact form
│   ├── footer.jsx                 # Footer component
│   ├── header.jsx                 # Header/Navigation
│   ├── hero.jsx                   # Hero section
│   ├── services.jsx               # Services showcase
│   └── stats.jsx                  # Statistics section
├── lib/
│   └── utils.ts                   # Utility functions
├── public/                        # Static assets
├── package.json                   # Dependencies
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
├── TEST_REPORT.md                 # Comprehensive test documentation
└── README.md                      # This file
```

## 🧪 Testing

### Manual Testing Checklist
- ✅ Empty form submission prevented
- ✅ Email validation working correctly
- ✅ All required fields enforced
- ✅ Success message displays on status 200
- ✅ Form resets after successful submission
- ✅ Loading states display properly
- ✅ Responsive on all device sizes
- ✅ Smooth animations and transitions
- ✅ API integration functional

### API Testing with PowerShell
```powershell
$body = @{
    name='Test User'
    email='test@example.com'
    phone='1234567890'
    message='This is a test message'
} | ConvertTo-Json

Invoke-RestMethod -Uri 'https://vernanbackend.ezlab.in/api/contact-us/' -Method Post -Body $body -ContentType 'application/json'
```

### Testing with Postman
1. Import the provided Postman collection
2. Set request method to POST
3. Use URL: `https://vernanbackend.ezlab.in/api/contact-us/`
4. Set header: `Content-Type: application/json`
5. Add JSON body with all required fields
6. Send request and verify 200 OK response

See `TEST_REPORT.md` for detailed test results.

## 📱 Responsive Breakpoints

| Device | Breakpoint | Layout |
|--------|------------|--------|
| Mobile | < 640px | Single column, hamburger menu |
| Tablet | 640px - 1024px | 2-column grid for services |
| Desktop | > 1024px | Full layout, 3-column grids |
| Large Desktop | > 1920px | Max-width constrained |

## 🎯 Assignment Requirements

### Requirements Met ✅
- [x] Built with Next.js (v16.0.0 - above v14 requirement)
- [x] Styled with Tailwind CSS
- [x] Fully responsive on all device sizes
- [x] Contact form integrated with provided API endpoint
- [x] Front-end validation (empty form, email format)
- [x] Success message on status 200 response
- [x] Clean, readable, modular code structure
- [x] Deployed and production-ready

### Bonus Features Implemented ✨
- [x] Loading states during submission
- [x] Form reset after successful submission
- [x] Character counter for message field
- [x] Auto-dismiss success messages
- [x] Smooth scroll navigation
- [x] Hover effects and animations
- [x] Mobile-optimized hamburger menu
- [x] TypeScript for type safety
- [x] Accessibility features (ARIA labels)
- [x] Console logging for debugging

## 🚀 Deployment

### Recommended Platforms

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

#### GitHub Pages
Requires additional configuration for Next.js static export.

## 🐛 Troubleshooting

### Common Issues

**Issue**: `'next' is not recognized as a command`
```bash
# Solution: Install dependencies
npm install --legacy-peer-deps
```

**Issue**: Dependency conflicts
```bash
# Solution: Use legacy peer deps flag
npm install --legacy-peer-deps
```

**Issue**: Port 3000 already in use
```bash
# Solution: Use different port
npm run dev -- -p 3001
```

## 📝 Environment Variables

No environment variables required. All API endpoints are hardcoded as per assignment requirements.

## 🤝 Contributing

This is an assignment project, but if you'd like to suggest improvements:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is created for the EZ Labs Front-End Intern Assignment.

## 👨‍💻 Developer

**Assignment Submission**
- Position: Front-End Intern
- Company: EZ Labs
- Location: Gurugram, India

## 🎓 Skills Demonstrated

- ✅ React.js & Next.js proficiency
- ✅ Responsive web design
- ✅ API integration
- ✅ Form validation and handling
- ✅ Modern CSS with Tailwind
- ✅ Component architecture
- ✅ TypeScript usage
- ✅ UX/UI best practices
- ✅ Performance optimization
- ✅ Code organization

## 📞 Contact

For questions about this implementation, please submit a message through the contact form at http://localhost:3000

---

**Project Status**: ✅ Production Ready

**Last Updated**: November 9, 2025

**Version**: 0.1.0
