# TarotLyfe Layout Patterns

## 1. Grid Layouts and Breakpoint Definitions

### Responsive Grid System
- **Base Grid**: 12-column CSS Grid with flexible gutters
- **Container Max-Width**: 1200px for optimal reading experience
- **Gutter Size**: 1rem (16px) on mobile, 1.5rem (24px) on desktop

### Breakpoint Definitions
```css
/* Mobile First Approach */
:root {
  --breakpoint-sm: 640px;   /* Small tablets */
  --breakpoint-md: 768px;   /* Tablets */
  --breakpoint-lg: 1024px;  /* Small desktops */
  --breakpoint-xl: 1280px;  /* Large desktops */
}
```

### Grid Usage Patterns
- **Mobile (< 640px)**: Single column, full-width cards
- **Tablet (640px - 1024px)**: 2-column for cards, single column for reading
- **Desktop (> 1024px)**: 3-column for card grids, 2-column for reading + sidebar

## 2. Section Blueprints

### Hero Section Pattern
```
[Logo/Nav]
[Centered Headline - Cinzel]
[Subheading - Marcellus]
[Primary CTA Button]
[Visual Element - Card or Mystical Imagery]
```

**Layout Rules:**
- Vertical centering on viewport
- Maximum content width: 600px
- Generous vertical spacing (3rem minimum)
- Background: Primary Indigo with subtle texture

### Card Reading Interface
```
[Card Display Area - Centered]
[Card Name - H2, Marcellus]
[Interpretation Text - Body, Inter]
[Reflection Prompt - Emphasized]
[Action Buttons - Horizontal Stack]
```

**Layout Rules:**
- Card image: Maximum 300px width, maintain aspect ratio
- Text content: Maximum 500px width for readability
- Buttons: Minimum 44px touch target
- Spacing: 2rem between major sections

### Journal Entry Form
```
[Date/Time Header]
[Mood Selector - Horizontal Pills]
[Rich Text Editor - Full Width]
[Tags Input - Flexible Width]
[Save/Export Actions - Right Aligned]
```

**Layout Rules:**
- Editor minimum height: 300px
- Maximum width: 700px for comfortable writing
- Sticky header on scroll
- Auto-save indicator in top-right

### History/Timeline View
```
[Filter Controls - Horizontal Bar]
[Entry Cards - Masonry Grid]
[Load More - Centered Button]
```

**Layout Rules:**
- Card width: 300px minimum, flexible maximum
- Masonry gap: 1rem
- Infinite scroll with pagination fallback

## 3. Gestalt Principles and Visual Hierarchy

### Similarity Principle
- **Card Components**: Consistent border radius (8px), shadow depth
- **Button Styles**: Uniform padding (0.75rem 1.5rem), consistent typography
- **Input Fields**: Matching border styles, focus states, and spacing

### Proximity Principle
- **Related Actions**: Group CTA buttons with 0.5rem spacing
- **Content Sections**: Separate with 2rem minimum vertical spacing
- **Form Elements**: Label-input pairs with 0.25rem spacing

### Visual Hierarchy Rules
1. **Primary Focus**: Cinzel headings, Gold Ochre CTAs, card imagery
2. **Secondary Elements**: Marcellus subheadings, Lavender accents
3. **Supporting Content**: Inter body text, Moonstone Gray containers
4. **Background Elements**: Subtle textures, minimal decorative elements

### Emphasis Patterns
- **High Importance**: Gold Ochre backgrounds, larger typography, increased spacing
- **Medium Importance**: Lavender accents, medium typography, standard spacing
- **Low Importance**: Muted colors, smaller typography, compressed spacing

## 4. Component Spacing and Alignment

### Vertical Rhythm
```css
/* Consistent vertical spacing scale */
.section-spacing {
  margin-bottom: var(--space-2xl); /* 3rem / 48px */
}

.component-spacing {
  margin-bottom: var(--space-lg); /* 1.5rem / 24px */
}

.element-spacing {
  margin-bottom: var(--space-md); /* 1rem / 16px */
}
```

### Horizontal Alignment
- **Text Content**: Left-aligned for readability, center-aligned for headings
- **Interactive Elements**: Center-aligned for primary actions, right-aligned for secondary
- **Navigation**: Left-aligned logo, right-aligned user actions

### Content Width Guidelines
- **Reading Content**: 45-75 characters per line (approximately 500-700px)
- **Form Inputs**: Minimum 280px, maximum 400px for single-line inputs
- **Card Components**: 280px minimum, 400px maximum width
- **Modal Dialogs**: 90% viewport width on mobile, 500px fixed on desktop

### Touch Target Specifications
- **Minimum Size**: 44px × 44px for all interactive elements
- **Recommended Size**: 48px × 48px for primary actions
- **Spacing**: Minimum 8px between adjacent touch targets
- **Visual Feedback**: Immediate response to touch/hover states

## 5. Layout Accessibility Considerations

### Focus Management
- Clear focus indicators with 2px solid outline
- Logical tab order following visual hierarchy
- Skip links for keyboard navigation
- Focus trapping in modal dialogs

### Screen Reader Support
- Semantic HTML structure (header, main, section, article)
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels for complex interactions
- Alternative text for decorative and functional images

### Responsive Considerations
- Text remains readable at 200% zoom
- Touch targets maintain minimum size across devices
- Content reflows without horizontal scrolling
- Critical actions remain accessible on small screens
