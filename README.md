# Professional Portfolio Website

A responsive, aesthetically pleasing portfolio website built with HTML, CSS, and JavaScript. This portfolio showcases skills, experience, projects, certificates, and education in a clean, modern design with smooth section transitions.

## Features

- **Responsive Design**: Looks great on all devices (desktop, tablet, mobile)
- **Section Navigation**: Navigate between different sections using the navigation buttons
- **Certificate Management**: View and upload certificates with flip card animations
- **Animated Skill Bars**: Visual representation of skill proficiency levels
- **Modern UI**: Clean, professional design with subtle animations and transitions
- **Mobile-Friendly Navigation**: Collapsible menu for smaller screens
- **Profile Image**: Professional display with animated gradient border box frame
- **Contact Modal**: Interactive contact form and information accessible via Contact Me button
- **Dark Mode Toggle**: Switch between light and dark themes with a simple click
- **Dynamic Typing Effect**: Professional titles animate with a typing effect in the home section
- **Project Showcase**: Interactive project cards with images and links to GitHub/demos
- **Scroll to Top Button**: Easy navigation back to the top of the page
- **Scroll Animations**: Elements animate into view when scrolling through sections

## File Structure

- `index.html` - Main HTML structure
- `styles.css` - CSS styling for the entire portfolio
- `script.js` - JavaScript functionality for interactive elements
- `README.md` - Project documentation
- `assets/images/` - Directory for storing portfolio images

## Setup Instructions

1. Clone or download this repository
2. Add your profile image to the `assets/images/` directory named as `profile.jpg`
3. Add project images to the `assets/images/` directory
4. Open the `index.html` file in your web browser to view the portfolio locally
5. Customize the content, colors, and styles to match your personal information and preferences

## Adding Your Profile Image

To add your profile image:
1. Save your professional photo as `My Image.jpg` in the root directory of your portfolio
2. Recommended image size: at least 400x500 pixels (portrait aspect ratio works best)
3. The image will be displayed in an elegant box frame with an animated gradient border on the homepage

## Customization

### Personal Information

Update your personal information in the `index.html` file:

- Name, contact details, and social links in the home section
- Skills and proficiency levels in the skills section
- Work experience in the experience section
- Projects in the projects section
- Certificates in the certificates section
- Education details in the education section

### Dark Mode

The portfolio includes a dark mode toggle that:
- Saves user preference in browser's localStorage
- Automatically detects system theme preference
- Provides high contrast for better readability
- Features smooth transition between themes

### Dynamic Typing Effect

The home section includes a typing effect that showcases multiple professional titles:
- Edit the text array in `script.js` to customize your professional titles
- Adjust timing parameters for typing speed and delay between titles

### Colors and Styling

The portfolio uses CSS variables for consistent styling. You can easily update the colors by modifying the variables in the `:root` section of `styles.css`:

```css
:root {
    --primary-color: #6c63ff;      /* Main accent color */
    --secondary-color: #2d2b55;    /* Secondary color */
    --text-dark: #333;             /* Dark text color */
    --text-light: #f8f9fa;         /* Light text color */
    --background-light: #f8f9fa;   /* Light background */
    --background-dark: #18162c;    /* Dark background */
    --card-bg: #ffffff;            /* Card background */
    --card-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);  /* Card shadow */
    --hover-color: #554fd8;        /* Hover state color */
    --border-color: rgba(0, 0, 0, 0.1); /* Border color */
    --navbar-bg: rgba(255, 255, 255, 0.95); /* Navbar background */
}

/* Dark theme variables are in body.dark-theme */
```

## Project Section Customization

The projects section now includes:
1. Modern 3D card design with perspective rotation on hover
2. Responsive grid layout that adapts to different screen sizes
3. Single-column layout on mobile, two-column on tablets, three-column on desktops
4. Elegant animated shadow effects for depth perception
5. Animated tech stack tags with interactive hover states
6. Sequential animation for list items with staggered timing

To customize:
1. Modify the project descriptions and technology stack
2. Adjust the 3D effect parameters in the CSS for different visual impact
3. Add or remove projects by duplicating the card structure
4. Customize the column layout and spacing in the media queries

## Certificate Upload Feature

The portfolio includes a feature to upload and display certificates:

1. Click on the "Upload New Certificate" card in the certificates section
2. Select an image file from your computer
3. The certificate will be displayed with a flip animation
4. Click "View Certificate" to see the full-size certificate image

## Contact Form Feature

The portfolio includes a contact form accessible via the "Contact Me" button:

1. All contact information is neatly organized in a modal dialog
2. Contact details include LinkedIn, GitHub, email, and phone number
3. Interactive form allows visitors to send a message directly
4. Smooth animations and transitions enhance user experience

## Browser Compatibility

This portfolio is compatible with:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## License

This project is free to use for personal portfolios.

## Credits

- Font Awesome for icons
- Google Fonts for typography 