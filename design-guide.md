# Stuard.eu Design Guide

## Brand Identity

### Logo Design
- **Primary Logo**: Rainbow gradient "S" in circular background
- **Colors**: Multi-color gradient (pink → purple → blue → green → yellow → red)
- **Symbols**: Hearts (💕), Stars (⭐), Sparkles (✨), Circus tent (🎪)
- **Animation**: Pulse, wiggle, float, and bounce effects

### Color Palette

#### Primary Colors
- **Twister Pink**: #ff6b9d
- **Twister Purple**: #a855f7  
- **Twister Blue**: #3b82f6
- **Twister Green**: #10b981
- **Twister Yellow**: #f59e0b
- **Twister Red**: #ef4444

#### Gradients
- **Rainbow**: Linear gradient using all primary colors
- **Hero**: Pink → Purple → Blue
- **Twister Play**: Purple → Pink → Red (dark variants)
- **Communities**: Blue → Green → Yellow

## Layout Structure

### Header
- Sticky navigation with glassmorphism effect
- Logo with animated elements (hearts, stars)
- Rainbow text treatment for brand name
- Responsive mobile menu

### Hero Section
- Large centered logo with floating animations
- Rainbow gradient text for main headline
- Dual CTA buttons with hover effects
- Three-column feature highlights with glass cards

### Content Sections
- **Dating**: Pink/Purple/Blue gradient background
- **Twister Play**: Dark purple/pink/red with 18+ indicators
- **Communities**: Blue/Green/Yellow light gradients
- **CTA**: Bold purple/blue gradient with white text

### Interactive Elements

#### Buttons
- **Primary**: Rainbow gradient with hover scale
- **Secondary**: Glass effect with colored borders  
- **Twister**: Dark gradients with pulse animation
- **Hover Effects**: Scale transform + confetti animation

#### Cards
- Glass morphism effect (backdrop-blur + transparency)
- Colored left borders for categorization
- Hover effects with shadow and scale
- Animated icons (bounce, wiggle, float)

## Typography

### Headings
- **H1**: 5xl-7xl, bold, rainbow text treatment
- **H2**: 4xl-5xl, bold, rainbow or colored text
- **H3**: xl-2xl, bold, section-specific colors

### Body Text
- **Primary**: Gray-700 for main content
- **Secondary**: Gray-600 for descriptions
- **Light**: Gray-400 for footer/meta text

## Animation System

### Keyframes
- **Rainbow**: Background position animation for gradients
- **Float**: Vertical translation (-10px to 0px)
- **Wiggle**: Rotation (-3deg to 3deg)
- **Pulse-slow**: Opacity animation (3s duration)
- **Bounce-slow**: Bounce effect (2s duration)

### Interactive Effects
- **Hover Confetti**: Burst animation on button hover
- **Scale Transform**: 1.05x scale on hover
- **Color Transitions**: Smooth color changes
- **Shadow Effects**: Enhanced shadows on hover

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column, stacked elements)
- **Tablet**: 768px - 1024px (2-column grids)
- **Desktop**: > 1024px (full multi-column layouts)

### Mobile Optimizations
- Hamburger menu for navigation
- Stacked CTA buttons
- Single-column card layouts
- Reduced animation complexity

## Safety & Trust Elements

### Age Verification
- Red badges with 18+ indicators
- Clear messaging about verification requirements
- Separate sections for adult content

### Security Messaging
- Encryption indicators
- Privacy policy links
- Moderation badges (24/7)
- Safety center access

## Content Guidelines

### Tone of Voice
- Playful but professional
- Adult-friendly without being explicit
- Inclusive and welcoming
- Safety-focused

### Visual Hierarchy
1. Rainbow logo and brand name
2. Main value proposition
3. Feature highlights
4. Call-to-action buttons
5. Supporting information

## Technical Implementation

### CSS Framework
- Tailwind CSS for utility classes
- Custom CSS for animations and effects
- Responsive grid system
- Glass morphism utilities

### JavaScript Features
- Confetti animation system
- Smooth scrolling navigation
- Live user count simulation
- Interactive hover effects

### Performance
- Optimized animations (transform/opacity only)
- Efficient gradient implementations
- Minimal JavaScript footprint
- Progressive enhancement approach