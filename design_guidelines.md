# Wholegreen Foundation Landing Page - Design Guidelines

## Design Approach
**Nature-Inspired Minimalism**: A warm, organic design that reflects community empowerment through clean layouts, soft visual elements, and borderless sections that flow naturally into one another.

## Brand Identity

### Color Palette
- **Primary Green**: #053003 (Deep forest green for headers, key text, and primary CTAs)
- **Accent Green**: #6f9e05 (Vibrant olive for highlights, icons, and interactive elements)
- **Light Accent**: #d2fec9 (Soft mint for backgrounds, subtle accents, and visual breathing room)
- **Supporting**: White, soft grays for text hierarchy and backgrounds

### Typography
**Font Family**: Poppins (primary) or Inter (fallback) from Google Fonts

- **Hero/H1**: 3.5rem (mobile: 2.5rem), Bold (700), #053003
- **Section Headers/H2**: 2.5rem (mobile: 2rem), SemiBold (600), #053003
- **Subsections/H3**: 1.75rem (mobile: 1.5rem), Medium (500), #6f9e05
- **Body Text**: 1.125rem, Regular (400), #333333
- **Captions/Meta**: 0.875rem, Regular (400), #666666

## Layout System

### Spacing Scale
Use Tailwind units: **4, 8, 12, 16, 20, 24** for consistent rhythm
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 to gap-12
- Content margins: mx-4 (mobile), mx-auto with max-w-6xl (desktop)

### Container Strategy
- **Full-width sections**: No borders, natural flow between sections
- **Content containers**: max-w-6xl centered, generous padding
- **No boxes or borders**: Use whitespace and subtle background colors for separation

## Page Structure & Components

### 1. Header (Sticky)
- Logo/Foundation name (left), Navigation links (center), CTA buttons (right)
- Transparent background transitioning to solid on scroll
- Mobile: Hamburger menu with slide-in navigation

### 2. Hero Section
**Large Community Hero Image**: Full-width, warm image showing people engaged in community activities, learning, or craft work
- Image overlay: Subtle gradient (rgba(5, 48, 3, 0.4) to transparent)
- Centered content: Foundation name, tagline, three CTA buttons with blurred backgrounds
- Buttons: "Join Us" (primary), "Donate" (accent), "Partner With Us" (outline)
- Height: 85vh (mobile: 70vh)

### 3. Mission Statement
- Centered layout, max-w-4xl
- Large, impactful quote-style typography
- Soft #d2fec9 background with gentle fade

### 4. 5 Pillars Operational Model
- Grid layout: 5 columns (desktop), 2 columns (tablet), 1 column (mobile)
- Each pillar: Icon (top), title, brief description
- Icons: Simple line icons in #6f9e05
- Hover: Gentle scale and lift effect

### 5. Youth Event "Flipping the Margin"
- Two-column layout: Event description (left), Funding table (right)
- **Funding Table**: Borderless, soft row dividers, clean typography
- Alternating subtle row backgrounds (#f9f9f9)
- Include in-kind sponsorship callout

### 6. Partnership Types
- Three-card layout (Funding, Skill, Community Partners)
- Soft rounded corners, no borders, subtle shadow on hover
- Icon at top, description below
- CTA: "Partner With Us" button opens modal form

### 7. Community Incubation Hub Vision
- Image + text layout (60/40 split)
- Inspirational imagery of a creative workspace or community hub
- Vision statement with CTA to learn more

### 8. Founder & Director Profiles
- Side-by-side cards with circular photos
- Professional headshots with warm, natural backgrounds
- Name, title, short bio
- Soft card design with subtle elevation

### 9. Call to Action Section
- Centered inspirational quote in large typography
- Four prominent buttons: Sponsor | Partner | Donate | Volunteer
- Background: Subtle #d2fec9 with texture or pattern

### 10. Contact Section
- Multi-column: Contact form (left), Contact info + social (right)
- Form fields: Full Name, Email, Message
- Contact details with icons (email, phone, social handle)
- Simple, accessible form design

## Interactive Elements

### Forms & Modals
- **Partner/Sponsor Modal**: Overlay with backdrop blur, centered card
- Form fields: Name, Email, Interest dropdown, Message textarea
- Submit button: #6f9e05 with hover state
- All forms submit to: wholegreenfoundation@gmail.com

### Buttons
- **Primary**: #6f9e05 background, white text, rounded-lg
- **Secondary**: #053003 background, white text
- **Outline**: Border #6f9e05, text #6f9e05
- **Blurred (on images)**: backdrop-blur-md, semi-transparent white background
- Hover: Gentle lift, slight brightness increase
- No complex hover animations - keep interactions simple and accessible

## Animations & Interactions

### Scroll Behaviors
- Smooth scrolling navigation between sections
- Gentle fade-in on scroll for section reveals
- Subtle parallax on hero image (optional, very subtle)

### Transitions
- Fade-in: opacity 0 to 1, duration 0.6s
- Slide-up: translate-y 20px to 0, duration 0.5s
- Stagger: Delay each element by 0.1s in grids

**Animation Principle**: Minimal and purposeful - enhance, don't distract

## Images

### Hero Section
**Primary Hero Image**: Wide, warm photograph showing community members engaged in learning or collaborative activities. Should evoke hope, connection, and empowerment.

### Community Incubation Hub
**Vision Image**: Modern, eco-friendly creative space or workshop setting with natural light, showing potential for innovation and collaboration.

### Founder/Director Photos
**Professional Headshots**: Warm, approachable portraits with neutral or natural backgrounds.

### Supporting Imagery (Optional)
Authentic photos of participants in training sessions, craft work, or technology workshops throughout the page to reinforce mission.

## Responsive Behavior
- **Desktop (>1024px)**: Multi-column layouts, side-by-side content
- **Tablet (768-1023px)**: 2-column grids, adjusted spacing
- **Mobile (<768px)**: Single column, stacked layouts, larger touch targets
- Ensure all CTAs and forms are easily accessible on mobile

## Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Focus states visible and clear

## Tone & Voice
**Hopeful, Inclusive, Community-Driven**: Every design element should reinforce the foundation's mission of empowerment, opportunity, and transformation. Use warm, welcoming visuals and clear, accessible language throughout.