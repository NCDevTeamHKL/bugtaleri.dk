/**
 * @file design.ts
 * @description This file serves as the comprehensive Design System Document for the Bugtaleri.dk website.
 * It defines the entire visual identity, including color palettes, typography, layout principles,
 * component styling, placement, dimensions, and functionality. This document is the single source of truth
 * for all design decisions to ensure consistency and a cohesive user experience across the platform.
 */

// --- I. BRAND IDENTITY & PHILOSOPHY ---

export const BrandPhilosophy = {
  name: "Bugtaleri.dk - Sine",
  tagline: "Underholdning for alle aldre.",
  personality: [
    "Playful & Fun",
    "Professional & Trustworthy",
    "Creative & Magical",
    "Warm & Approachable",
  ],
  targetAudience: "Families, children's event planners, corporate event coordinators, and aspiring ventriloquists.",
  mission: "To spread joy and wonder through the art of ventriloquism, offering high-quality entertainment, products, and education.",
};


// --- II. COLOR PALETTE ---

export const Colors = {
  // Primary Palette: Forms the core of the brand identity.
  brand_primary: {
    hex: '#E6F5C7',
    description: "Light Pastel Yellow-Green. Used as the main background color for the body, providing a soft, friendly, and organic feel.",
    usage: ['Main page background'],
  },
  brand_pink: {
    hex: '#FFB6C1',
    description: "Bright Pink. The primary action color, used for buttons and key calls-to-action. It's vibrant, joyful, and attention-grabbing.",
    usage: ['Primary buttons', 'Key links', 'Highlight elements'],
  },
  brand_dark: {
    hex: '#2D2C2F',
    description: "Deep Charcoal Gray. The main text and header color. Provides strong contrast and a sense of grounding and professionalism.",
    usage: ['Headings', 'Body text', 'Footer background', 'Secondary buttons'],
  },

  // Secondary & Accent Palette: Used to add visual interest and highlight specific elements.
  brand_accent: {
    hex: '#FFD166',
    description: "Warm Sunshine Yellow. Used for accents, highlights, and elements that need to stand out, like sale tags or progress bars.",
    usage: ['Cart item count badge', 'Progress bars', 'Key icons'],
  },
  brand_green: {
    hex: '#7CBF45',
    description: "Vibrant Green. Signifies success, availability, and positive reinforcement.",
    usage: ['"In stock" status', 'Success messages'],
  },
  brand_blue: {
    hex: '#66B2FF',
    description: "Medium Blue. Used for links and interactive navigation elements to indicate clickability.",
    usage: ['Active navigation links', 'Text links', 'Form input focus state'],
  },
  brand_orange: {
    hex: '#FF6B6B',
    description: "Fiery Orange. An energetic color for secondary calls-to-action or special announcements.",
    usage: ['Promotional banners', 'Secondary CTAs'],
  },

  // Utility Palette: For neutral backgrounds, borders, and states.
  utility_white: {
    hex: '#FFFFFF',
    description: "Pure White. Used for card backgrounds, modal dialogs, and form inputs to create clean, readable content areas.",
    usage: ['Component backgrounds (cards, modals)', 'Input fields'],
  },
  utility_gray_light: {
    hex: '#F3F4F6', // Equivalent to Tailwind's gray-100
    description: "Light Gray. Used for subtle backgrounds, like in the checkout summary, to differentiate sections.",
    usage: ['Section backgrounds', 'Inner component backgrounds'],
  },
  utility_gray_medium: {
    hex: '#D1D5DB', // Equivalent to Tailwind's gray-300
    description: "Medium Gray. Used for borders and dividers.",
    usage: ['Borders', 'Dividers', 'Input field borders'],
  },
  utility_gray_dark: {
    hex: '#6B7281', // Equivalent to Tailwind's gray-500
    description: "Dark Gray. Used for secondary text, placeholders, and descriptive labels.",
    usage: ['Helper text', 'Placeholders', 'Meta information'],
  },
  utility_red: {
    hex: '#D63031',
    description: "Signal Red. Reserved for destructive actions, error messages, and 'out of stock' labels.",
    usage: ['Danger buttons', 'Error text', '"Out of stock" status'],
  },
};


// --- III. TYPOGRAPHY ---

export const Typography = {
  primaryFont: {
    name: "Baloo 2",
    family: "'Baloo 2', sans-serif",
    weights: ['700 (Bold)', '800 (ExtraBold)'],
    description: "A rounded, friendly, and bold font used exclusively for headings (h1, h2, h3) and the logo. It captures the playful spirit of the brand.",
  },
  secondaryFont: {
    name: "Poppins",
    family: "'Poppins', sans-serif",
    weights: ['400 (Regular)', '600 (SemiBold)'],
    description: "A clean, geometric sans-serif font used for all body text, paragraphs, labels, and UI elements. It is highly readable and professional.",
  },
  scale: {
    h1: { fontSize: "3rem (48px) to 3.75rem (60px)", fontWeight: 800, fontFamily: "'Baloo 2', sans-serif", description: "Primary page titles (e.g., 'Velkommen til Bugtaleri.dk')." },
    h2: { fontSize: "2.25rem (36px)", fontWeight: 700, fontFamily: "'Baloo 2', sans-serif", description: "Major section headings (e.g., 'Udvalgte Produkter')." },
    h3: { fontSize: "1.25rem (20px) to 1.5rem (24px)", fontWeight: 700, fontFamily: "'Baloo 2', sans-serif", description: "Card titles and subsection headings." },
    body: { fontSize: "1rem (16px)", fontWeight: 400, fontFamily: "'Poppins', sans-serif", description: "Standard paragraph text." },
    label: { fontSize: "0.875rem (14px)", fontWeight: 600, fontFamily: "'Poppins', sans-serif", description: "Form labels, meta text (e.g., product category), and small descriptions." },
  },
};


// --- IV. LAYOUT & SPACING ---

export const Layout = {
  overallStructure: {
    placement: "A standard flex-column layout occupying the full viewport height (`min-h-screen`).",
    header: {
      placement: "Sticky at the top of the viewport (`sticky top-0`) with a high z-index (`z-50`) to remain above all other content.",
      description: "Contains primary navigation and branding.",
    },
    main: {
      placement: "Occupies the space between the header and footer (`flex-grow`). Contains the primary page content.",
      size: "Horizontally centered with a max-width of 1280px (`container mx-auto`).",
      padding: "Vertical padding of `py-8` (32px) and horizontal padding of `px-4` (16px) up to `px-8` (32px) on larger screens.",
    },
    footer: {
      placement: "At the bottom of the page, below the main content.",
      description: "Contains secondary navigation, contact information, and copyright.",
    }
  },
  grid: {
    main: "A flexible grid system is used, typically with 1, 2, 3, or 4 columns depending on viewport size.",
    gap: "2rem (32px)", // Standard gap between grid items.
  },
};


// --- V. COMPONENT DESIGN & FUNCTIONALITY ---

export const Components = {
  header: {
    placement: "Full-width bar at the top of the page.",
    size: "Height of `h-20` (80px).",
    color: {
      background: Colors.utility_white.hex,
      border: "A subtle bottom border of `border-gray-200`.",
      text: Colors.brand_dark.hex,
    },
    style: "Includes a `shadow-md` for depth.",
    layout: "A flex container (`flex items-center justify-between`) within the main site container.",
    elements: {
      logo: {
        placement: "Top-left corner.",
        size: "150px width, 40px height.",
        color: `Text color is ${Colors.brand_dark.hex}, transitioning to ${Colors.brand_blue.hex} on hover.`,
        function: "Acts as a link (`<Link>`) to the homepage ('/')."
      },
      socialIcons: {
        placement: "To the right of the logo on medium screens and up.",
        size: "Each icon is `w-6 h-6` (24x24px).",
        color: "Uses the official brand colors for each platform (Facebook blue, Instagram pink, etc.).",
        function: "External links opening in a new tab (`target='_blank'`). They have a `hover:scale-110` effect."
      },
      navigation: {
        placement: "Horizontally centered in the header on medium screens and up.",
        layout: "Links are spaced with `space-x-8` (32px).",
        color: {
          default: Colors.brand_dark.hex,
          active: Colors.brand_blue.hex,
          hover: Colors.brand_blue.hex,
        },
        typography: "Text size `text-lg` (18px), font-semibold.",
        function: "Uses `<NavLink>` to apply active styles (the blue color) to the current page's link."
      },
      userAndCartIcons: {
        placement: "Top-right corner.",
        size: "Icons are `h-7 w-7` (28x28px).",
        color: { icon: Colors.brand_dark.hex, hover: Colors.brand_blue.hex },
        function: "User icon links to `/dashboard` if logged in, otherwise `/login`. Cart icon links to `/cart`.",
        cartBadge: {
          placement: "Absolute positioned on the top-right of the cart icon (`-top-2 -right-2`).",
          size: "`h-5 w-5` (20x20px), circular.",
          color: { background: Colors.brand_accent.hex, text: Colors.brand_dark.hex },
          typography: "Text size `text-xs` (12px), bold.",
          function: "Displays the total number of items in the cart. Only visible if `cartCount > 0`."
        }
      }
    }
  },

  footer: {
    placement: "Bottom of the document.",
    size: "Vertical padding of `py-12` (48px).",
    color: {
      background: Colors.brand_dark.hex,
      text: "`text-gray-200` for primary text, `text-gray-400` for secondary text.",
      links: `Hover color is ${Colors.brand_blue.hex}.`,
      heading: `Section headings use ${Colors.brand_accent.hex}.`
    },
    layout: "A two-column grid (`md:grid-cols-2`) on medium screens, stacking to a single column on mobile. A top border (`border-t border-gray-700`) separates the copyright notice.",
    function: "Provides quick links to key pages and displays legal information."
  },

  buttons: {
    size: "Padding of `px-8 py-3` (32px horizontal, 12px vertical).",
    typography: "font-body (`Poppins`), font-bold, `text-lg` (18px).",
    style: "Fully rounded (`rounded-full`), with a drop shadow (`shadow-md`).",
    function: "Standard HTML `<button>` or used within a `<Link>`. Has a `hover:scale-105` transform effect. Disabled state has 50% opacity and a 'not-allowed' cursor.",
    variants: {
      primary: { color: { background: Colors.brand_pink.hex, text: Colors.brand_dark.hex }, description: "For the most important actions (e.g., 'Læg i kurv')." },
      secondary: { color: { background: Colors.brand_dark.hex, text: Colors.utility_white.hex }, description: "For alternative actions (e.g., 'Gå til Webshop', 'Log ud')." },
      danger: { color: { background: Colors.utility_red.hex, text: Colors.utility_white.hex }, description: "For destructive actions (e.g., 'Tøm Kurv')." },
    },
  },

  cards: {
    baseStyle: "Rounded-lg (`rounded-lg`) with a large shadow (`shadow-lg`). Overflow is hidden to contain child elements.",
    color: { background: Colors.utility_white.hex },
    function: "The entire card is a link to the detail page. On hover, it lifts slightly (`hover:-translate-y-2`) with a smooth transition.",
    elements: {
      image: {
        placement: "Top of the card.",
        size: "Full width of the card. Product card image height is `h-56` (224px), Course card is `h-48` (192px).",
        style: "`object-cover` to ensure the image fills the space without distortion.",
      },
      content: {
        placement: "Bottom part of the card.",
        size: "Padding of `p-6` (24px).",
        layout: "Flex column to arrange content vertically.",
      },
      stockBadge: {
        placement: "Absolute positioned at the top-right corner of the image container.",
        color: { background: Colors.utility_red.hex, text: Colors.utility_white.hex },
        typography: "`text-xs` (12px), bold.",
        function: "Only displayed if `product.stock === 0`."
      }
    }
  },

  forms: {
    layout: "Elements are arranged vertically with a spacing of `space-y-4` or `space-y-6`.",
    inputs: {
      size: "Full width (`w-full`) with padding, e.g., `p-2`.",
      color: {
        background: Colors.utility_white.hex,
        text: Colors.brand_dark.hex,
        border: `Default is \`border-gray-300\`. On focus, ring and border color become ${Colors.brand_blue.hex}.`,
      },
      style: "Rounded corners (`rounded-md`) with a subtle shadow (`shadow-sm`).",
      function: "Standard text, email, password, and number inputs. Password input includes a toggle to show/hide the value."
    },
    labels: {
      typography: "font-medium, `text-sm` (14px).",
      color: { text: "`text-gray-700`" },
      placement: "Positioned directly above its corresponding input field."
    }
  },
  
  heroSection: {
    placement: "The first section on the HomePage.",
    size: "Large padding (`p-12`).",
    color: {
      background: Colors.utility_white.hex,
      heading: Colors.brand_dark.hex,
      paragraph: "`text-gray-700`."
    },
    style: "Rounded corners (`rounded-lg`) with a prominent shadow (`shadow-xl`).",
    layout: "Centered text (`text-center`). Buttons are displayed in a row with `space-x-4`.",
    function: "Provides a welcome message and primary calls-to-action to guide the user to key sections ('Shows' and 'Webshop')."
  },

  modals: {
    placement: "Fixed position to cover the entire viewport (`fixed inset-0`). Centered content using flexbox.",
    size: "Dialog box has a max-width, e.g., `max-w-lg` for the contact modal.",
    color: {
      overlay: "Semi-transparent black (`bg-black bg-opacity-60`).",
      dialog: `Background is ${Colors.utility_white.hex}.`,
    },
    style: "High z-index (`z-50`) to appear above all content. Dialog has rounded corners and a large shadow.",
    function: "Modal can be closed by clicking the overlay, the 'close' button, or pressing the 'Escape' key. When open, body scrolling is disabled."
  },

  gallery: {
    layout: "A responsive grid with 2, 3, or 4 columns.",
    image: {
      style: "Images inside the grid have a `hover:scale-110` effect within an `overflow-hidden` container, creating a zoom effect.",
      function: "Clicking an image opens the lightbox modal.",
    },
    lightbox: {
      image: {
        size: "Fills the available space while maintaining aspect ratio, up to `max-h-[90vh]`.",
      },
      controls: {
        placement: "Navigation arrows are positioned vertically centered on the left and right sides. Close and download buttons are top-right.",
        size: "Buttons are circular, e.g., `h-12 w-12` for arrows.",
        color: { background: "semi-transparent white (`bg-white bg-opacity-50`).", text: Colors.brand_dark.hex },
        function: "Allows navigation between images (arrow keys or clicking arrows), downloading the current image, and closing the modal.",
      }
    }
  }
};
