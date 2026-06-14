# Project Context - NS Gift Hub

## Project Overview

NS Gift Hub is a modern ecommerce platform for customized and personalized gifts. The objective is to build a premium, mobile-first shopping experience that closely replicates the approved Figma design while following industry-standard frontend development practices.

The website should feel elegant, trustworthy, modern, and conversion-focused rather than looking like a generic marketplace.

---

# Primary Goal

Replicate the approved Figma design as accurately as possible while maintaining:

- Clean architecture
- Reusable components
- Responsive design
- Accessibility standards
- High performance
- Scalability

The implementation should prioritize pixel-perfect design fidelity without compromising code quality.

---

# Technology Stack

## Frontend

- React JS
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- React Router DOM
- Framer Motion
- React Hook Form
- Zod Validation
- Axios
- TanStack Query

## Backend:
- Node.js + Express
- MySQL
- Hostinger VPS

## UI Component System

- shadcn/ui
- Lucide Icons

---

# Development Standards

## Code Quality

Follow industry-standard practices:

- Functional components only
- Reusable component architecture
- Avoid duplicate code
- Avoid inline styling
- Maintain separation of concerns
- Consistent naming conventions
- Modular folder structure
- Clean and maintainable code

## Performance

Implement:

- Lazy loading
- Code splitting
- Dynamic imports
- Optimized images
- Responsive image loading
- Minimized re-renders

Target:

- Lighthouse Score 90+
- Mobile First Performance
- Fast initial load

---

# Design Replication Requirements

## Important

The approved Figma design is the source of truth.

The implementation must:

- Match layout structure
- Match spacing system
- Match typography
- Match color palette
- Match component hierarchy
- Match visual hierarchy
- Match responsiveness

Do not redesign unless absolutely necessary.

If there is ambiguity:

1. Follow Figma first
2. Follow modern UX best practices second

---

# Design Principles

The website should feel:

- Premium
- Elegant
- Minimal
- Modern
- Trustworthy
- Mobile-first

Avoid:

- Excessive gradients
- Overly colorful UI
- Generic ecommerce appearance
- Cluttered layouts

---

# Brand Personality

NS Gift Hub specializes in personalized gifting.

Brand attributes:

- Emotional
- Creative
- Personalized
- Professional
- Friendly
- Premium

Users should immediately understand that products are customizable and made specifically for them.

---

# Typography

Suggested Fonts:

Headings:
- Playfair Display

Body:
- Inter

Buttons:
- Poppins

Typography should feel premium and easy to read.

---

# Core Pages

## Landing Page

Sections:

- Hero Banner
- Featured Categories
- Best Sellers
- Why Choose Us
- How It Works
- Testimonials
- Instagram Showcase
- FAQ
- Footer

---

## Product Listing Page

Features:

- Search
- Filters
- Sorting
- Pagination
- Responsive Product Grid

---

## Product Details Page

Must feel similar to modern ecommerce platforms.

Features:

- Product Gallery
- Product Information
- Pricing
- Description
- Customization Options
- Delivery Information
- Reviews
- Related Products
- FAQ

---

## Cart Page

Features:

- Product Summary
- Quantity Updates
- Price Breakdown
- Checkout CTA

---

## Checkout Page

Features:

- Shipping Details
- Order Summary
- Payment Method
- Confirmation Flow

---

## Admin Dashboard

Features:

- Product Management
- Order Management
- Customer Management
- Analytics Overview

---

## Product Builder Page

Most important admin feature.

Purpose:

Allow owner to create products while seeing a live customer-facing preview.

Layout:

Desktop:
- Left → Product Form
- Right → Live Preview

Mobile:
- Edit Mode
- Preview Mode

---

# Product Builder Requirements

Fields:

## Product Information

- Product Name
- Category
- Description
- Tags

## Pricing

- Original Price
- Sale Price
- Shipping

## Inventory

- SKU
- Quantity

## Images

- Main Image
- Gallery Images

## Customization Settings

Enable:

- Photo Upload
- Name Printing
- Custom Text
- Font Selection
- Color Selection

---

# Live Preview System

The Product Builder and Product Details Page must share the same UI components.

Flow:

Admin Input
→ Product Data
→ Shared Product Component
→ Customer Product Page

This ensures:

"What admin sees is exactly what customer sees."

---

# Mobile First Requirements

Since most users arrive from Instagram:

Mobile experience is the highest priority.

Requirements:

- Responsive layouts
- Large touch targets
- Sticky CTA buttons
- Fast loading
- One-handed usability
- Optimized images

Target breakpoints:

- Mobile
- Tablet
- Desktop

Design mobile first, then scale upward.

---

# Animation Guidelines

Use Framer Motion.

Include:

- Smooth page transitions
- Section reveal animations
- Hover effects
- Product image transitions
- Button interactions

Avoid:

- Distracting animations
- Excessive motion

Animations should enhance usability.

---

# Folder Structure

src/
├── assets/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── products/
│   └── admin/
├── pages/
├── routes/
├── hooks/
├── services/
├── context/
├── utils/
├── constants/
├── layouts/
└── styles/

---

# Accessibility

Must support:

- Semantic HTML
- Keyboard navigation
- Accessible forms
- Proper contrast ratios
- Screen reader compatibility

---

# Final Objective

Build a premium, production-ready customized gifting platform that:

- Replicates the approved Figma design with high accuracy
- Follows modern React + Vite best practices
- Uses reusable and scalable architecture
- Delivers excellent mobile UX
- Provides a live customization preview experience
- Meets professional industry standards for maintainability and performance

# Figma Replication Requirement

## Source of Truth

The provided Figma design is the primary design reference for this project.

All frontend implementation must closely replicate:

- Layout structure
- Component hierarchy
- Typography
- Color palette
- Spacing system
- Border radius
- Shadows
- Responsive behavior
- Visual hierarchy
- Interactions

The objective is not to reinterpret or redesign the UI.

The objective is to faithfully reproduce the approved Figma design while maintaining production-level code quality.

If any design decision is unclear:

1. Follow the Figma design first.
2. Follow existing project design patterns second.
3. Follow modern UX best practices third.

Developers should avoid introducing new visual styles unless required for functionality not covered in the design.

Pixel-perfect accuracy is strongly preferred.