# Hero Component

A React functional component for the hero section of the Cryovant Systems website, featuring a cold/cryo aesthetic with enhanced particle animations and smooth gradient transitions.

## Features

- **Responsive Design**: Adapts to different screen sizes with improved mobile experience
- **Modern Styling**: Uses CSS modules for scoped styling
- **Google Fonts**: Montserrat, Mulish, and Poppins fonts
- **Interactive Elements**: Hover effects on buttons
- **Accessibility**: Proper semantic HTML structure
- **Particle Animation**: Interactive particle system with mouse repulsion
- **Animated Gradient**: Smooth gradient background animation with cold theme
- **Canvas-based Animation**: High-performance particle rendering
- **High DPI Support**: Crisp rendering on retina displays

## Structure

The Hero component includes:

1. **Animated Gradient Background**: Smooth color transitions with cold theme
2. **Particle System**: Interactive particles with mouse repulsion
3. **Welcome Divider**: Styled text divider with "Welcome to Cryovant Systems"
4. **Main Heading**: Large heading with highlighted text
5. **Description**: Subtitle describing services
6. **Call-to-Action Buttons**: "READ MORE" and "GET A QUOTE" buttons

## Animation Features

### Particle System

- **120 particles** with smooth movement (increased from 80)
- **Mouse interaction**: Particles repulse from cursor with 250px range
- **Dynamic connections**: Lines between nearby particles (200px range)
- **Smooth physics**: Improved damping and boundary collision
- **Performance optimized**: Canvas-based rendering with device pixel ratio support
- **Thinner lines**: 0.5px width for more elegant connections

### Animated Gradient

- **3-color cold gradient**: #1e3a8a (deep blue), #0f172a (dark slate), #0ea5e9 (sky blue)
- **20-second cycle**: Slower, more elegant color transitions
- **-45deg angle**: Matches original design
- **Infinite loop**: Continuous animation

## Color Theme - Cryo Aesthetic

The component uses a cold/cryo color scheme:

- **Primary Blue**: `#0ea5e9` (sky blue)
- **Dark Slate**: `#0f172a` (deep dark blue)
- **Deep Blue**: `#1e3a8a` (navy blue)
- **Light Gray**: `#e2e8f0` (light text)
- **White**: `#ffffff` (primary text)

## Usage

```tsx
import Hero from './components/Hero';

export default function Home() {
  return (
    <div>
      <Hero />
    </div>
  );
}
```

## Customization

### Colors

The component uses the following cold color scheme:

- Primary Blue: `#0ea5e9`
- Dark Slate: `#0f172a`
- Deep Blue: `#1e3a8a`
- Light Gray: `#e2e8f0`
- White: `#ffffff`

### Fonts

- Montserrat: Used for headings
- Mulish: Used for body text and buttons
- Poppins: Used for divider text

### Particle Settings

Edit the particle configuration in `Hero.tsx`:

- `particleCount`: Number of particles (default: 120)
- `repulsionDistance`: Mouse repulsion range (default: 250px)
- `connectionDistance`: Line connection range (default: 200px)
- `particleSpeed`: Movement speed multiplier
- `damping`: Velocity reduction factor

### Background Image

To use a custom background image:

1. Place your image in `public/images/`
2. Uncomment the background-image line in `Hero.module.css`
3. Update the image path

### Content

Edit the content in `Hero.tsx`:

- Welcome text
- Main heading
- Description
- Button text and links

## Files

- `Hero.tsx`: React component with enhanced particle animation
- `Hero.module.css`: Styled component styles with cold theme
- `README.md`: This documentation

## Dependencies

- Next.js 14+
- React 18+
- Google Fonts (Montserrat, Mulish, Poppins)
- Canvas API (built-in browser support)

## Performance Notes

- Particle animation uses `requestAnimationFrame` for smooth 60fps
- Canvas rendering is hardware-accelerated with device pixel ratio support
- Mouse events are optimized for better performance
- Component cleanup prevents memory leaks
- High DPI display support for crisp rendering
- Improved responsive design for all screen sizes
