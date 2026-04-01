# SPEC.md - Banco Moderno Website

## 1. Project Overview

- **Project Name**: Banco Stellar
- **Type**: Corporate banking website (single-page with multiple sections)
- **Core Functionality**: A professional bank landing page showcasing services, benefits, and contact information with smooth navigation and modern aesthetics
- **Target Users**: Individual customers and businesses seeking banking services

---

## 2. UI/UX Specification

### Layout Structure

**Sections (in order):**
1. **Navigation Bar** - Fixed top, transparent on hero, solid on scroll
2. **Hero Section** - Full viewport height, bold headline with CTA buttons
3. **Services Section** - 3-column grid of banking services
4. **Statistics Section** - Dark background with key metrics
5. **Benefits Section** - Alternating image/text cards
6. **Testimonials** - Customer quotes carousel
7. **Contact Section** - Form and contact info
8. **Footer** - Links, social media, legal

**Responsive Breakpoints:**
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

### Visual Design

**Color Palette:**
- Primary: `#0D1B2A` (Deep Navy)
- Secondary: `#1B3A4B` (Teal Navy)
- Accent: `#41EAD4` (Electric Cyan)
- Accent Secondary: `#FF6B35` (Coral Orange)
- Light: `#F7F9FC` (Off-white)
- Text Dark: `#1A1A2E`
- Text Light: `#FFFFFF`

**Typography:**
- Headings: "Outfit" (Google Fonts) - weights 600, 700, 800
- Body: "DM Sans" (Google Fonts) - weights 400, 500
- Hero Title: 56px desktop / 36px mobile
- Section Titles: 40px desktop / 28px mobile
- Body Text: 16px
- Small Text: 14px

**Spacing System:**
- Section Padding: 100px vertical (desktop), 60px (mobile)
- Container Max Width: 1200px
- Card Padding: 32px
- Grid Gap: 32px

**Visual Effects:**
- Cards: 0 4px 24px rgba(13, 27, 42, 0.08) shadow
- Hover lift: translateY(-8px) with shadow increase
- Buttons: subtle gradient overlay on hover
- Accent elements: 4px solid left border on cards
- Smooth transitions: 0.3s ease for all interactive elements

### Components

**Navigation:**
- Logo (left) - "BANCO STELLAR" text with icon
- Links (center): Inicio, Servicios, Nosotros, Contacto
- CTA Button (right): "Client Portal" styled button
- Mobile: hamburger menu with slide-in drawer

**Hero:**
- Large headline with gradient text on key word
- Subheadline paragraph
- Two buttons: primary (filled) and secondary (outlined)
- Abstract geometric background shapes

**Service Cards:**
- Icon (48px, accent color)
- Title (20px)
- Description (14px)
- "Learn more" link
- Hover: lift + accent border appears

**Statistics:**
- Dark background with subtle pattern
- 4 large numbers with labels
- Number counter animation on scroll

**Testimonials:**
- Customer photo (circular, 80px)
- Quote text in italics
- Name and role
- Star rating

**Contact Form:**
- Name, Email, Subject, Message fields
- Submit button with loading state
- Form validation with error messages

**Footer:**
- 4 columns: About, Services, Contact, Social
- Dark background
- Copyright and legal links

---

## 3. Functionality Specification

### Core Features

1. **Smooth Scroll Navigation** - Click nav links to scroll to sections
2. **Sticky Navigation** - Nav becomes solid after scrolling past hero
3. **Mobile Menu Toggle** - Hamburger opens/closes mobile nav
4. **Scroll Animations** - Elements fade in as they enter viewport
5. **Statistics Counter** - Numbers animate from 0 to target on scroll
6. **Form Validation** - Client-side validation for contact form
7. **Hover Interactions** - All interactive elements have hover states

### User Interactions

- Nav links → smooth scroll to section
- CTA buttons → highlight on hover
- Service cards → lift + reveal accent border
- Mobile menu → slide in/out with overlay
- Form submit → validate → show success message

### Edge Cases

- Mobile menu should close when clicking outside
- Form should prevent submission if invalid
- Navigation should work with JavaScript disabled (anchor links)

---

## 4. Acceptance Criteria

1. ✓ Page loads without errors
2. ✓ All 8 sections are visible and properly styled
3. ✓ Navigation scrolls smoothly to each section
4. ✓ Mobile menu works on small screens
5. ✓ Service cards have hover effect
6. ✓ Statistics section displays numbers
7. ✓ Contact form has validation
8. ✓ Responsive on mobile, tablet, desktop
9. ✓ All fonts load correctly
10. ✓ Color scheme matches spec exactly

---

## 5. File Structure

```
BancoStellar/
├── index.html
├── styles.css
└── app.js