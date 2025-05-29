# TarotLyfe Component Library

## 1. Reusable UI Components

### Button Components

#### Primary Button
```css
.btn-primary {
  background: var(--color-gold-ochre);
  color: var(--color-primary-indigo);
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
}

.btn-primary:hover {
  background: #F0B968;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(245, 199, 126, 0.3);
}

.btn-primary:focus {
  outline: 2px solid var(--color-primary-lavender);
  outline-offset: 2px;
}
```

#### Secondary Button
```css
.btn-secondary {
  background: transparent;
  color: var(--color-primary-lavender);
  border: 2px solid var(--color-primary-lavender);
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 1rem;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 44px;
}

.btn-secondary:hover {
  background: var(--color-primary-lavender);
  color: var(--color-primary-indigo);
}
```

#### Tertiary Button (Text Only)
```css
.btn-tertiary {
  background: transparent;
  color: var(--color-rose-quartz);
  border: none;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 0.875rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: color 0.2s ease;
}

.btn-tertiary:hover {
  color: var(--color-primary-lavender);
}
```

### Input Components

#### Text Input
```css
.input-text {
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  padding: 0.75rem 1rem;
  border: 2px solid var(--color-moonstone-gray);
  border-radius: 6px;
  background: var(--color-cloud-white);
  color: var(--color-primary-indigo);
  width: 100%;
  max-width: 400px;
  transition: border-color 0.2s ease;
}

.input-text:focus {
  outline: none;
  border-color: var(--color-primary-lavender);
  box-shadow: 0 0 0 3px rgba(191, 170, 227, 0.1);
}

.input-text::placeholder {
  color: #8B8B9A;
  font-style: italic;
}
```

#### Rich Text Editor
```css
.editor-container {
  border: 2px solid var(--color-moonstone-gray);
  border-radius: 8px;
  background: var(--color-cloud-white);
  min-height: 300px;
  max-width: 700px;
}

.editor-toolbar {
  padding: 0.5rem 1rem;
  border-bottom: 1px solid var(--color-moonstone-gray);
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.editor-content {
  padding: 1rem;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--color-primary-indigo);
}
```

### Navigation Components

#### Primary Navigation
```css
.nav-primary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: var(--color-primary-indigo);
  border-bottom: 1px solid var(--color-moonstone-gray);
}

.nav-logo {
  font-family: 'Cinzel', serif;
  font-size: 1.5rem;
  color: var(--color-primary-lavender);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-link {
  color: var(--color-cloud-white);
  text-decoration: none;
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary-lavender);
}
```

### Modal Components

#### Standard Modal
```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(30, 30, 47, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: var(--color-cloud-white);
  border-radius: 12px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.modal-title {
  font-family: 'Marcellus', serif;
  font-size: 1.5rem;
  color: var(--color-primary-indigo);
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--color-moonstone-gray);
  cursor: pointer;
  padding: 0.25rem;
}
```

## 2. Card Components

### Tarot Card Display
```css
.tarot-card {
  background: var(--color-cloud-white);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(30, 30, 47, 0.1);
  text-align: center;
  max-width: 300px;
  margin: 0 auto;
}

.tarot-card-image {
  width: 100%;
  max-width: 200px;
  height: auto;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.tarot-card-name {
  font-family: 'Marcellus', serif;
  font-size: 1.25rem;
  color: var(--color-primary-indigo);
  margin-bottom: 0.5rem;
}

.tarot-card-meaning {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: var(--color-moonstone-gray);
  font-style: italic;
}
```

### Journal Entry Card
```css
.journal-card {
  background: var(--color-cloud-white);
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid var(--color-rose-quartz);
  box-shadow: 0 2px 8px rgba(30, 30, 47, 0.05);
  margin-bottom: 1rem;
}

.journal-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.journal-card-date {
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  color: var(--color-moonstone-gray);
}

.journal-card-mood {
  background: var(--color-rose-quartz);
  color: var(--color-primary-indigo);
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.75rem;
  font-weight: 500;
}

.journal-card-content {
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
  color: var(--color-primary-indigo);
}
```

## 3. Form Components

### Mood Selector
```css
.mood-selector {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.mood-pill {
  background: var(--color-moonstone-gray);
  color: var(--color-cloud-white);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mood-pill:hover,
.mood-pill.active {
  background: var(--color-rose-quartz);
  color: var(--color-primary-indigo);
}
```

### Tag Input
```css
.tag-input-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 2px solid var(--color-moonstone-gray);
  border-radius: 6px;
  background: var(--color-cloud-white);
  min-height: 44px;
}

.tag {
  background: var(--color-primary-lavender);
  color: var(--color-primary-indigo);
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tag-remove {
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  font-size: 0.875rem;
}
```

## 4. Emphasis Patterns

### Shadows and Depth
```css
/* Elevation levels */
.elevation-1 {
  box-shadow: 0 1px 3px rgba(30, 30, 47, 0.1);
}

.elevation-2 {
  box-shadow: 0 4px 12px rgba(30, 30, 47, 0.1);
}

.elevation-3 {
  box-shadow: 0 8px 24px rgba(30, 30, 47, 0.15);
}

.elevation-4 {
  box-shadow: 0 16px 40px rgba(30, 30, 47, 0.2);
}
```

### Gradients
```css
.gradient-mystical {
  background: linear-gradient(135deg, var(--color-primary-indigo) 0%, var(--color-moonstone-gray) 100%);
}

.gradient-warm {
  background: linear-gradient(135deg, var(--color-rose-quartz) 0%, var(--color-gold-ochre) 100%);
}

.gradient-ethereal {
  background: linear-gradient(135deg, var(--color-primary-lavender) 0%, var(--color-cloud-white) 100%);
}
```

### Hover and Focus States
```css
.interactive-element {
  transition: all 0.2s ease;
}

.interactive-element:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(30, 30, 47, 0.15);
}

.interactive-element:focus {
  outline: 2px solid var(--color-primary-lavender);
  outline-offset: 2px;
}

.interactive-element:active {
  transform: translateY(0);
}
```

## 5. Accessibility Features

### Focus Outlines
```css
.focus-visible {
  outline: 2px solid var(--color-primary-lavender);
  outline-offset: 2px;
  border-radius: 4px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .focus-visible {
    outline: 3px solid;
    outline-color: Highlight;
  }
}
```

### ARIA Roles and Labels
```html
<!-- Button with ARIA label -->
<button class="btn-primary" aria-label="Draw a new tarot card">
  Draw Card
</button>

<!-- Modal with proper ARIA attributes -->
<div class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="modal-content">
    <h2 id="modal-title" class="modal-title">Card Interpretation</h2>
    <!-- Modal content -->
  </div>
</div>

<!-- Form with proper labeling -->
<label for="journal-entry" class="sr-only">Journal entry</label>
<textarea id="journal-entry" class="editor-content" aria-describedby="entry-help">
</textarea>
<div id="entry-help" class="help-text">Write your thoughts and reflections here</div>
```

### Keyboard Interactions
```css
/* Skip links for keyboard navigation */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--color-primary-indigo);
  color: var(--color-cloud-white);
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
  z-index: 1001;
}

.skip-link:focus {
  top: 6px;
}

/* Focus trap for modals */
.modal-content:focus {
  outline: none;
}

/* Keyboard-only focus indicators */
.js-focus-visible .interactive-element:focus:not(.focus-visible) {
  outline: none;
}
```

### Screen Reader Support
```css
/* Screen reader only text */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Ensure sufficient color contrast */
@media (prefers-contrast: high) {
  :root {
    --color-primary-indigo: #000000;
    --color-cloud-white: #ffffff;
    --color-moonstone-gray: #666666;
  }
}
