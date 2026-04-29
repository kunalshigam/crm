---
name: Next-Gen CRM Core
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#4a4455'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#7b7486'
  outline-variant: '#ccc3d7'
  surface-tint: '#7331df'
  primary: '#5300b7'
  on-primary: '#ffffff'
  primary-container: '#6d28d9'
  on-primary-container: '#dac5ff'
  inverse-primary: '#d3bbff'
  secondary: '#5d5d67'
  on-secondary: '#ffffff'
  secondary-container: '#e3e1ed'
  on-secondary-container: '#64636d'
  tertiary: '#403f4f'
  on-tertiary: '#ffffff'
  tertiary-container: '#585667'
  on-tertiary-container: '#d0cce0'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ebddff'
  primary-fixed-dim: '#d3bbff'
  on-primary-fixed: '#250059'
  on-primary-fixed-variant: '#5b00c5'
  secondary-fixed: '#e3e1ed'
  secondary-fixed-dim: '#c7c5d1'
  on-secondary-fixed: '#1a1b23'
  on-secondary-fixed-variant: '#46464f'
  tertiary-fixed: '#e4e0f5'
  tertiary-fixed-dim: '#c7c4d8'
  on-tertiary-fixed: '#1b1a29'
  on-tertiary-fixed-variant: '#464555'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  body-base:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-page: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered to evoke a sense of high-end precision, intelligence, and fluid productivity. It targets modern enterprises that value sophisticated aesthetics alongside powerful functionality. 

The style is a fusion of **Minimalism** and **Glassmorphism**, leveraging generous whitespace, translucent structural layers, and high-fidelity depth. By utilizing deep purple as a singular focal point against a pristine white and soft-lavender backdrop, the UI feels expansive and premium. The "next-gen" emotional response is achieved through "breathing" interfaces—elements that feel light yet grounded by multi-layered, ambient shadows.

## Colors

The palette is anchored by **Deep Purple (#6D28D9)**, used strategically for primary actions and brand presence. The secondary and tertiary colors are derived from the purple spectrum—extra-soft lavenders that replace traditional grays to maintain a "warm-clean" atmosphere. 

Backgrounds are predominantly white, while secondary surfaces utilize a semi-transparent glass effect. Gradients are subtle, reserved for high-impact buttons or progress indicators to provide a sense of luminous energy without overwhelming the content.

## Typography

This design system exclusively utilizes **Inter** to maintain a systematic, utilitarian clarity. The type hierarchy relies on significant weight contrast and tight letter-spacing for headlines to create an editorial, high-end feel. Body text uses a slightly increased line-height for maximum legibility in data-heavy CRM environments. Labels use a semi-bold weight and subtle tracking to differentiate them from interactive body elements.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop views, centering content within a 1440px container to ensure visual focus. A 12-column system is used with wide 24px gutters to prevent information density fatigue. 

The vertical rhythm is based on a 4px baseline, but large-scale components (like CRM cards) should utilize "Airy Spacing"—prioritizing 32px or 40px internal padding to reinforce the high-end, luxury software aesthetic.

## Elevation & Depth

Depth is the primary communicator of hierarchy. The design system uses three distinct levels:

1.  **Base Layer:** Flat white background.
2.  **Glass Layer:** 70-80% opacity surfaces with a 20px-40px Backdrop Blur. These surfaces feature a 1px inner border (white, 20% opacity) to catch the light.
3.  **Floating Layer:** Reserved for active cards and modals. These use "Next-Gen Shadows"—a combination of a deep, low-opacity spread and a tight, colored ambient shadow tinted with the primary purple (#6D28D9 at 5-10% opacity) to make elements appear as if they are hovering over a luminous source.

## Shapes

The design system adopts a **Rounded** shape language (ROUND_TWELVE) to soften the professional environment and make the CRM feel more approachable. 

-   **Standard Elements (Inputs/Small Buttons):** 0.5rem (8px).
-   **Cards and Containers:** 1rem (16px).
-   **Modals and Featured Sections:** 1.5rem (24px).

Strict adherence to these large radii is required to maintain the "next-gen" softness across all interactive surfaces.

## Components

**Buttons**  
Primary buttons feature a subtle gradient (#6D28D9 to #8B5CF6) and a deep shadow that expands slightly on hover. Secondary buttons use the soft purple background with no border.

**Glass Cards**  
The signature component. Used for dashboard widgets. Must include `backdrop-filter: blur(20px)` and a thin, 1px semi-transparent border.

**Input Fields**  
Backgrounds should be a very pale lavender (#F5F3FF). On focus, the border transitions to the primary purple with a 4px soft outer glow.

**Chips & Tags**  
Pill-shaped with high-contrast text. Use the primary purple at 10% opacity for the background and 100% opacity for the text.

**Data Tables**  
Rows should have generous vertical padding (16px) and use "Ghost Dividers"—thin lines at 5% opacity—to maintain a clean look. 

**Timeline/Activity Feed**  
A vertical stem in soft purple with glassmorphism nodes to represent the CRM’s history tracking, emphasizing the flow of time and data.