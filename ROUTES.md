# Test2_Android _Validation — Screens & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend/frontend_runs/run_d29c423e_20260708_072327/project
npm install && npx expo start
# Press 'a' for Android, 'i' for iOS simulator, 'w' for web,
# or scan the QR code with the Expo Go app on a physical iOS/Android device.

## Screens
| Screen | File | Description |
|--------|------|-------------|
| Features | src/screens/FeaturesScreen.tsx | Home/landing experience with hero, collaboration cards, feature highlights, and testimonials. |
| Pricing | src/screens/PricingScreen.tsx | Pricing plans with selectable cards and plan highlights. |
| Testimonials | src/screens/TestimonialsScreen.tsx | Swipeable testimonial cards with pagination indicators. |
| Resources | src/screens/ResourcesScreen.tsx | Resource library cards with selectable state. |
| Company | src/screens/CompanyScreen.tsx | Company values and enterprise positioning. |
| Contact | src/screens/ContactScreen.tsx | Contact form with validation, submit/reset, success state. |
| Login | src/screens/LoginScreen.tsx | Login form with forgot password and Google sign-in CTA. |
| NotFound | src/screens/NotFoundScreen.tsx | Fallback screen for unknown routes. |

## Navigation map
- Features -> Pricing (tap “Get Started Free” or “View Pricing”)
- Drawer menu -> Features/Pricing/Testimonials/Resources/Company/Contact/Login (tap drawer item)
- Any screen -> Drawer (tap hamburger menu)

## Shared components
- src/components/HeaderBar.tsx — Sticky header with centered title and menu button.
- src/components/PrimaryButton.tsx — Primary CTA button with scale animation.
- src/components/SectionHeader.tsx — Section title/subtitle block.
- src/components/FeatureCard.tsx — Feature highlight card.
- src/components/TestimonialCard.tsx — Testimonial swipe card with avatar and rating.
- src/components/PricingCard.tsx — Pricing plan card with feature list and CTA.

## Design tokens
primary, primaryDark, primaryLight, accent, background, surface, card, border, textPrimary, textSecondary, textDisabled, textInverse, success, warning, error, info, shadowColor
