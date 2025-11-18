# beans 🫘

**"Spill your beans, we'll take care of it"**

A social platform where women support each other through life's challenges, find career opportunities, and share authentic moments.

## 🚀 Quick Start

### Local Development

1. **Clone or Download** this repository
2. **Open** `index.html` in your browser
3. That's it! The site is fully functional with static files.

### Deploy to GitHub Pages

1. **Create a new repository** on GitHub
2. **Upload these files**:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
3. **Enable GitHub Pages**:
   - Go to repository Settings
   - Scroll to "Pages" section
   - Select branch: `main`
   - Select folder: `/ (root)`
   - Click Save
4. Your site will be live at: `https://yourusername.github.io/repository-name`

### Deploy to Vercel

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Push to GitHub** first, then:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Or deploy directly** via CLI:
   ```bash
   vercel
   ```

## 📁 File Structure

```
beans/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🎨 Features

- ✨ Animated bouncing beans logo
- 💬 Post composer for sharing thoughts
- 💼 Job board integration (ready for API)
- 📸 Photo sharing capability
- 🔄 Tab switching (All Posts, Jobs, Photos)
- 📱 Responsive design
- 🎯 Quick action buttons
- 💚 Support card with motivation

## 🛠️ Customization

### Change Colors

Edit `styles.css` and modify these color variables:

```css
/* Primary Colors */
Terracotta: #c97d60
Sage Green: #7fa883
Warm Cream: #f5f1ed
Deep Charcoal: #3d3229
Warm Gold: #d4a76a
```

### Add More Posts

In `index.html`, duplicate any `.post-card` or `.job-card` div and customize the content.

### Modify Navigation

Edit the `.header-nav` section in `index.html` to add/remove navigation items.

## 🔮 Future Development

This is a **static frontend prototype**. To make it fully functional, you'll need:

### Backend Requirements:
- User authentication system
- Database (PostgreSQL, MongoDB)
- API endpoints for:
  - Posts (CRUD operations)
  - Jobs (fetch from partner APIs)
  - User profiles
  - Comments and interactions
  - Image uploads

### Suggested Tech Stack:
- **Frontend**: React.js or Vue.js (for dynamic content)
- **Backend**: Node.js + Express, Django, or Ruby on Rails
- **Database**: PostgreSQL or MongoDB
- **Storage**: AWS S3 or Cloudinary (for images)
- **Authentication**: Auth0, Firebase Auth, or JWT

### API Integration Opportunities:
- WiCys Job Board API
- Women Who Code API
- Lean In Opportunities
- Custom partner integrations

## 🤝 Contributing

This is a prototype for demonstration. To contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull review

## 📝 License

This project is open source and available under the MIT License.

## 💡 About beans

beans is designed to be the daily destination for women seeking authentic community, career opportunities, and emotional support - all in one welcoming space.

**Core Values:**
- Genuine care over superficial engagement
- Radical honesty with empathetic support
- Collective strength through shared experiences
- Safe space for vulnerability without judgment

---

**Ready to build something amazing?** 🚀

For questions or support, reach out to the beans team.

*"I took care of it."* 💚