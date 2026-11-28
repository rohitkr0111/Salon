/**
 * Centralized Site Configuration
 * Changing client information here automatically updates all relevant sections.
 */

export const siteConfig = {
  // Brand Identity
  salonName: "Glamour Beauty Salon",
  tagline: "Elevate Your Confidence",
  logo: {
    icon: "🌸",
    mainText: "Glamour",
    subText: "BEAUTY SALON",
  },

  // Color Palette Reference
  colors: {
    blushPink: "#F8E5E9",
    rosePink: "#D95D82",
    warmIvory: "#FFFDFC",
    lightBeige: "#F3EDE7",
    deepBlack: "#171515",
    mutedGold: "#C5A46D",
  },

  // Top Bar Details (Exact from reference)
  topBar: {
    address: "123 Beauty Lane, Glamour City",
    timing: "Mon - Sun: 10:00 AM - 8:00 PM",
    phone: "+92 312 3456789",
    phoneDisplay: "+92 312 3456789",
    socials: {
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      pinterest: "https://pinterest.com",
      youtube: "https://youtube.com",
    }
  },

  // Hero Section
  hero: {
    scriptSubtitle: "Enhance Your",
    title: "BEAUTY",
    subtitle: "Elevate Your Confidence",
    description: "We bring out the best in you with our premium beauty & salon services.",
    primaryCtaText: "BOOK APPOINTMENT",
    secondaryCtaText: "WATCH VIDEO",
    modelImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },

  // About Section (From reference)
  about: {
    scriptTag: "About Us",
    title: "WELCOME TO GLAMOUR BEAUTY SALON",
    description1: "At Glamour Beauty Salon, we believe beauty is more than just looks — it's confidence, self-care and elegance.",
    description2: "Our expert team is dedicated to providing top-quality services in a luxurious and relaxing environment.",
    ctaText: "READ MORE",
    interiorImage: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=85",
  },

  // Special Offer (From reference)
  specialOffer: {
    scriptTag: "Special Offer",
    badge: "Limited Time Promotion",
    headline: "GET 20% OFF",
    subheadline: "ON YOUR FIRST VISIT",
    description: "Book your appointment today and experience the best in beauty care.",
    ctaText: "BOOK APPOINTMENT",
    discountCode: "GLAMOUR20",
  },

  // Contact Information
  contact: {
    addressLine1: "123 Beauty Lane,",
    city: "Glamour City",
    phone: "+92 312 3456789",
    email: "info@glamoursalon.com",
    website: "www.glamoursalon.com",
    whatsappNumber: "923123456789", // WhatsApp country code + number without plus
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.680695024443!2d67.06548777583626!3d24.87474777791896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33eeb6d2b489d%3A0xd68d99903b418a0c!2sBeauty%20Salon!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s",
  },

  // Opening Hours Table
  openingHours: [
    { days: "Monday - Friday", hours: "10:00 AM - 8:00 PM" },
    { days: "Saturday", hours: "10:00 AM - 9:00 PM" },
    { days: "Sunday", hours: "11:00 AM - 6:00 PM" },
  ],

  // Footer Branding
  footer: {
    aboutText: "Your beauty, our passion. We bring perfection to your style with premium care.",
    copyrightYear: 2026,
  }
};
