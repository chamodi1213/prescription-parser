# Design Guidelines: Prescription Analysis Web Application

## Design Approach
**System Selected:** Material Design with Healthcare Modifications
**Rationale:** Medical utility applications require trustworthy, accessible interfaces with clear visual feedback for validation results. Material Design provides robust patterns for data display, status indicators, and form interactions essential for healthcare workflows.

## Color Palette

### Light Mode
- **Primary:** 210 100% 45% (Medical Blue - trust, professionalism)
- **Secondary:** 210 15% 25% (Slate - neutral, clinical)
- **Success:** 142 71% 45% (Green - valid results)
- **Error:** 0 84% 60% (Red - validation failures)
- **Warning:** 38 92% 50% (Amber - caution indicators)
- **Background:** 210 20% 98% (Off-white)
- **Surface:** 0 0% 100% (White cards)
- **Text Primary:** 210 15% 20%
- **Text Secondary:** 210 10% 45%

### Dark Mode
- **Primary:** 210 100% 65%
- **Background:** 210 15% 12%
- **Surface:** 210 15% 16%
- **Text Primary:** 210 15% 95%

## Typography
- **Font Family:** 'Inter' (primary), 'Roboto Mono' (for dosage/technical data)
- **Headings:** 600 weight, tight tracking
- **Body:** 400 weight, comfortable line-height (1.6)
- **Data Display:** 500 weight, tabular figures for numerical values
- **Scale:** Base 16px, headings from 24px-32px

## Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent card padding: p-6
- Section spacing: space-y-6 or space-y-8
- Component gaps: gap-4
- Max container width: max-w-4xl (focused, single-column workflow)

## Component Library

### Upload Interface
- **Drag-and-Drop Zone:** Dashed border (border-2 border-dashed), rounded-lg, p-12, transition on hover/drag
- **Visual States:** Default (subtle), Hover (primary border), Active drag (primary background with 10% opacity)
- **Upload Icon:** Large (h-16 w-16), primary color, centered
- **Image Preview:** Rounded corners (rounded-md), max height 400px, object-fit contain, with remove button overlay

### Model Selection
- **Checkbox Cards:** Surface background, border-2, rounded-lg, p-4, clickable entire card area
- **Selected State:** Primary border, subtle primary background tint
- **Card Content:** Model name (text-lg font-medium), brief description (text-sm text-secondary)
- **Layout:** Grid on desktop (grid-cols-2 gap-4), stack on mobile

### Results Display
- **Result Card:** Elevated surface (shadow-md), rounded-lg, p-6
- **Medicine Header:** Text-2xl font-semibold, primary color
- **Data Grid:** 2-column layout (label: value pairs), gap-3
- **Validation Badges:** 
  - Valid: Green background (10% opacity), green text, rounded-full, px-3 py-1
  - Invalid: Red background (10% opacity), red text
  - Checkmark/X icons inline
- **Confidence Meters:** Progress bars with percentage labels, color-coded by threshold (>90% green, 70-90% amber, <70% red)
- **Dividers:** Subtle gray lines between data sections

### Buttons
- **Primary CTA:** Solid primary background, white text, rounded-md, px-6 py-3, font-medium
- **Secondary:** Outline variant with primary border, primary text
- **Disabled State:** Reduced opacity (0.5), cursor-not-allowed
- **Loading State:** Spinner icon with "Processing..." text

### Status Indicators
- **Loading:** Centered spinner (h-8 w-8) with pulsing animation, "Analyzing prescription..." text below
- **Error Messages:** Error color background (10% opacity), error text, rounded-md, p-4, with error icon
- **Empty States:** Centered icon + text, muted colors

## Animations
**Minimal, Purposeful Only:**
- Upload zone: Scale 1.02 on drag-over (200ms ease)
- Results: Fade-in (300ms) when data loads
- No scroll animations, no decorative motion

## Accessibility
- WCAG AA contrast ratios minimum
- Keyboard navigation for all interactive elements
- ARIA labels for validation status
- Focus visible indicators (ring-2 ring-primary ring-offset-2)
- Screen reader announcements for result updates

## Images
**No Hero Image** - Functional medical tool, content-first approach
**Icons:** Use Heroicons (outline style) for upload, check/x marks, model indicators

## Layout Structure
1. **Header:** Simple logo/title, centered, py-6
2. **Main Container:** max-w-4xl mx-auto, px-4, space-y-8
3. **Upload Section:** Full-width card
4. **Model Selection:** Below upload, clear hierarchy
5. **Submit Button:** Full-width on mobile, auto width centered on desktop
6. **Results Section:** Appears below, replacing previous results

**Key Principle:** Linear workflow - each step flows naturally downward, clear visual progression from upload → select → submit → results.