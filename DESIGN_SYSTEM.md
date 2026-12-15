# AxomTech v2 · proposed identity

Both divisions share a single page, level-two headings, navigation weight and direct inquiry actions. The centered hero places a blue wave between the headline and the description. Use “AxomTech” consistently. Assam, India is the location. No team member is public until approved and added to src/data/team.ts.

## Identity and artwork

Use the supplied public/assets/axomtech-logo.png unchanged, including the “We Code Your Vision” tagline. The header and footer frame its transparent margins with CSS. The footer displays the mark in white. The favicon uses a simplified vector version of the A. Social previews use the 1200 × 630 banner at public/assets/axomtech-social.png. Organization metadata uses the complete logo.

## Color and type

| Role | Value |
|---|---|
| Ink, footer, dark highlights | #091328 |
| Primary action and emphasis | #1254ED |
| Label blue | #104DCC |
| Supporting copy | #485770 |
| Canvas and panels | #FFFFFF |
| Secondary surface | #F2F6FD |
| Separators | #D8E0EE |
| Control borders | #8695AB |
| Dark surface copy | #BCCAE2 |
| Error | #AB172A |

Inter with Arial and sans-serif fallbacks. Headings use weight 600 with tight tracking. Use the responsive type sizes in src/styles/globals.css.

## Layout and interaction

- Use a centered 90% container capped at 1680px with 20px mobile gutters. Keep the header and footer navigation labels consistent.
- Show the education catalog as expandable categories with selectable modules. Use a service selector, a strengths grid and a six-step timeline.
- Collapse navigation at 960px. Use a three-column process selector and stacked hero content on small screens.
- Preserve visible focus, labeled form fields, accessible error feedback and reduced-motion support.
- Homepage, dialog and contact page share the inquiry form. Submit to /api/inquiry.php on PHP hosting. Offer an email draft if submission fails. Server acceptance does not guarantee inbox delivery.
- Validate all five product categories, six services and six process steps at release.
