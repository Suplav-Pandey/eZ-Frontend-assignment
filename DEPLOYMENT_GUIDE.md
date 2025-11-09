# Deployment Guide

## Deploying to Vercel (Recommended)

Vercel is the easiest platform for deploying Next.js applications.

### Steps

1. **Create a GitHub Repository**
   ```bash
   # Initialize git (if not already done)
   git init
   
   # Add all files
   git add .
   
   # Commit changes
   git commit -m "Initial commit - V Films project"
   
   # Add remote repository (replace with your repo URL)
   git remote add origin https://github.com/yourusername/v-films.git
   
   # Push to GitHub
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" or "Log In" with GitHub
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Wait 2-3 minutes for deployment
   - Your site will be live at: `your-project.vercel.app`

### Using Vercel CLI (Alternative)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## Option 2: Netlify

### Step-by-Step Instructions

1. **Prepare for Netlify**
   
   Create a `netlify.toml` file in the root:
   ```toml
   [build]
     command = "npm run build"
     publish = ".next"
   
   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. **Deploy via Netlify Website**
   - Visit [netlify.com](https://netlify.com)
   - Sign up or log in
   - Click "Add new site" → "Import an existing project"
   - Connect to your Git provider (GitHub)
   - Select your repository
   - Build settings should auto-detect:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"
   - Wait for deployment
   - Your site will be live at: `random-name.netlify.app`

### Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

---

## Option 3: GitHub Pages

GitHub Pages requires additional configuration for Next.js.

### Configuration Steps

1. **Install next-static-export**
   ```bash
   npm install --save-dev next-export-optimize-images
   ```

2. **Update next.config.mjs**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
     basePath: '/your-repo-name',
   }
   
   export default nextConfig
   ```

3. **Build and Deploy**
   ```bash
   npm run build
   
   # The output will be in the 'out' folder
   # Push the 'out' folder contents to gh-pages branch
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages section
   - Select source branch (gh-pages)
   - Save

---

## Pre-Deployment Checklist ✅

Before deploying, ensure:

- [ ] All dependencies installed: `npm install --legacy-peer-deps`
- [ ] Project builds successfully: `npm run build`
- [ ] No console errors or warnings
- [ ] Contact form tested and working
- [ ] All validation working correctly
- [ ] Responsive design verified on all devices
- [ ] API endpoint is correct in production
- [ ] Git repository is up to date
- [ ] README.md is complete
- [ ] TEST_REPORT.md is included
- [ ] Postman collection is included

---

## Build Verification

Before deploying, test your production build locally:

```bash
# Create production build
npm run build

# Start production server
npm start

# Open http://localhost:3000
# Test all functionality
```

---

## Environment Variables

This project doesn't require environment variables as the API endpoint is hardcoded per assignment requirements.

If you need to add environment variables in the future:

### Vercel
- Go to Project Settings → Environment Variables
- Add variables with proper scope (Production/Preview/Development)

### Netlify
- Go to Site Settings → Environment Variables
- Add key-value pairs

---

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Wait for DNS propagation (up to 48 hours)

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation

---

## Post-Deployment Testing

After deployment, verify:

1. **Homepage Loads**
   - Visit your deployed URL
   - Verify all sections load correctly

2. **Navigation Works**
   - Test all navigation links
   - Verify smooth scrolling

3. **Contact Form Functions**
   - Fill out the form
   - Submit and verify success message
   - Check that API receives the data

4. **Responsive Design**
   - Test on mobile device
   - Test on tablet
   - Test on desktop

5. **Performance**
   - Run Lighthouse audit
   - Check load times
   - Verify no console errors

---

## Troubleshooting

### Build Fails

**Issue**: "Module not found" errors
```bash
# Solution: Clear cache and reinstall
rm -rf node_modules .next
npm install --legacy-peer-deps
npm run build
```

**Issue**: TypeScript errors
```bash
# Solution: Check tsconfig.json and fix type errors
npm run lint
```

### Deployment Issues

**Issue**: Site shows 404 error
- Check build output directory in platform settings
- Verify build command is correct
- Check for errors in deployment logs

**Issue**: API calls fail
- Verify API endpoint URL is correct
- Check CORS settings if needed
- Verify network requests in browser DevTools

### Performance Issues

**Issue**: Slow loading times
- Enable compression on hosting platform
- Optimize images
- Check bundle size with `npm run build`
- Consider code splitting

---

## Continuous Deployment

Both Vercel and Netlify support automatic deployments:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```

2. **Automatic Build**
   - Platform detects new commit
   - Automatically builds and deploys
   - Deployment notification sent

3. **Preview Deployments**
   - Create feature branch
   - Push changes
   - Get preview URL for testing
   - Merge to main when ready

---

## Monitoring

### Vercel Analytics
- Go to project dashboard
- View real-time analytics
- Monitor performance metrics

### Netlify Analytics
- Available on paid plans
- View traffic and performance
- Monitor form submissions

---

## Backup and Rollback

### Vercel
- Every deployment is saved
- Go to Deployments tab
- Click "Promote to Production" on any previous deployment

### Netlify
- All deployments are preserved
- Go to Deploys tab
- Click "Publish deploy" on any previous build

---

## Support Resources

### Vercel
- Documentation: https://vercel.com/docs
- Community: https://github.com/vercel/next.js/discussions

### Netlify
- Documentation: https://docs.netlify.com
- Community: https://answers.netlify.com

### Next.js
- Documentation: https://nextjs.org/docs
- GitHub: https://github.com/vercel/next.js

---

## Security Checklist

- [ ] No sensitive data in code
- [ ] API keys not exposed (if any)
- [ ] HTTPS enabled (automatic on Vercel/Netlify)
- [ ] Form validation working
- [ ] No console.log with sensitive data

---

## Final Steps

1. **Share Your Deployment**
   - Get your deployment URL
   - Share in assignment submission
   - Include in README.md

2. **Submit Repository**
   - GitHub repository URL
   - Live deployment URL
   - Postman collection
   - TEST_REPORT.md

3. **Verify Everything**
   - Test all features on live site
   - Verify mobile responsiveness
   - Check contact form submission
   - Confirm success messages

---

## Success! 🎉

Your V Films project is now live and ready for submission!

**Checklist for Submission:**
- ✅ GitHub repository URL
- ✅ Live deployment URL (Vercel/Netlify)
- ✅ Postman collection included
- ✅ TEST_REPORT.md included
- ✅ README.md complete
- ✅ All features working on live site

---

**Last Updated**: November 9, 2025
**Status**: Ready for Production ✅
