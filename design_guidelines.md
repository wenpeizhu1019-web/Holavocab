# Spanish Vocabulary Learning Game - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Duolingo's proven educational game interface, focusing on colorful, encouraging, and age-appropriate design that makes learning feel like play.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Duolingo Green: 140 85% 45% (main brand color)
- Success Green: 120 60% 50% (correct answers)
- Error Red: 0 75% 55% (incorrect answers)
- Progress Blue: 210 85% 60% (progress bar)

**Supporting Colors:**
- Background: 210 20% 98% (light mode)
- Text Dark: 220 15% 20%
- Card White: 0 0% 100%
- Accent Orange: 25 90% 60% (highlights and celebrations)

### B. Typography
**Primary Font:** Nunito (Google Fonts) - rounded, friendly, highly legible
- Headers: 700 weight, 24-32px
- Body text: 600 weight, 16-18px
- Question numbers: 400 weight, 14px
- Spanish words: 700 weight, 28-36px (prominent display)

### C. Layout System
**Spacing Units:** Tailwind units of 2, 4, 6, 8, and 12
- Consistent padding: p-6 for cards, p-4 for buttons
- Margins: m-4 between sections, m-8 for major spacing
- Grid gaps: gap-4 for picture grid

### D. Component Library

**Progress Bar:**
- Full-width colorful gradient bar
- Rounded corners (rounded-full)
- Height: h-3
- Animated progress transitions
- Background container with light gray fill

**Question Display:**
- Large Spanish word in center focus
- Audio button with speaker icon
- Clean typography hierarchy
- Generous spacing around elements

**Picture Grid:**
- 2x2 grid layout on mobile, 4-column on desktop
- Rounded image containers (rounded-xl)
- Hover states with subtle scale transform
- Selected state with colored border
- Equal aspect ratios for all images

**Feedback Cards:**
- Slide-in animation from bottom
- Green background for correct, red for incorrect
- White text with clear messaging
- Rounded corners and drop shadow

**Buttons:**
- Large, rounded (rounded-xl) with generous padding
- High contrast colors
- Touch-friendly minimum 44px height
- Subtle shadow effects

### E. Game-Specific Elements

**Question Counter:**
- Small, unobtrusive text above main content
- Muted color to avoid distraction
- Format: "Question X of Y"

**Score Display:**
- Prominent placement in game over screen
- Large, celebratory typography
- Accompanied by encouraging messaging

**Audio Controls:**
- Prominent play button with speaker icon
- Auto-play functionality on question load
- Visual feedback during audio playback

## Interaction Design

**Answer Selection:**
- Immediate visual feedback on tap/click
- Correct answers: green border + checkmark overlay
- Incorrect answers: red border + X overlay, with correct answer highlighted in green
- 2-second delay before proceeding to next question

**Progress Flow:**
- Smooth progress bar animations
- Question transitions with slide effects
- Celebratory micro-animations for correct answers

## Responsive Considerations
- Mobile-first design approach
- Touch-friendly button sizes (minimum 44px)
- Readable text sizes across all devices
- Optimized image grid for various screen sizes
- Landscape and portrait orientations supported

## Accessibility Features
- High color contrast ratios
- Clear visual hierarchy
- Audio controls with visual indicators
- Keyboard navigation support
- Screen reader friendly structure

## Images Section
**Vocabulary Images:** 4 distinct images per question showing clear, recognizable objects/concepts. Images should be bright, colorful illustrations or photos with high contrast. Place in a 2x2 grid below the Spanish word and audio controls.

**Icon Assets:** Speaker icon for audio button, checkmark for correct answers, X for incorrect answers, progress indicators. Use Heroicons for consistency.

**No Hero Image:** This is a game interface focused on functionality rather than marketing presentation.