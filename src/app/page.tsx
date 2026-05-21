"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Shield, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Portfolio",
          id: "portfolio",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mavira Landscapes"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Crafting Zen Landscapes in Kolkata"
      description="Transforming spaces into elegant, relaxing environments. From feature walls to bespoke water fountains, we build your dream outdoor sanctuary."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-japanese-garden_23-2149359709.jpg",
          imageAlt: "Modern zen garden design",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/three-architects-front-modern-building_23-2147702504.jpg",
          imageAlt: "Office patio landscape architecture",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/botanical-leaves_23-2148121769.jpg",
          imageAlt: "Outdoor garden architectural lighting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/white-stairs_1417-1503.jpg",
          imageAlt: "Stunning garden feature wall",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/garden-with-wooden-bench-plants_250224-84.jpg",
          imageAlt: "Modern landscape design aesthetic",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/aerial-view-from-hong-kong_181624-34551.jpg",
          imageAlt: "Landscape architecture design work",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-stone-path-walk-run-garden_74190-8974.jpg",
          imageAlt: "Outdoor patio seating area landscape",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-tree-with-branches-leaves-podium_23-2150697844.jpg",
          imageAlt: "Serene meditation garden landscape",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/italian-sunset-garden_23-2151961759.jpg",
          imageAlt: "Luxury water fountain design garden",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cactus-plant-pot-by-window_53876-63382.jpg",
          imageAlt: "Zen landscape setup details",
        },
      ]}
      buttons={[
        {
          text: "Start Your Project",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/town-square-shenzhen_1359-1110.jpg",
          alt: "town square in Shenzhen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692369.jpg",
          alt: "Ai generated of modern styled entryway",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-zen-garden-landscape_23-2150724901.jpg",
          alt: "Beautiful zen garden landscape",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chinese-garden-n-zurich_1112-1154.jpg",
          alt: "Chinese garden n Zurich",
        },
        {
          src: "http://img.b2bpic.net/free-photo/brown-wooden-bench-near-green-plants_250224-356.jpg",
          alt: "Brown wooden bench near green plants",
        },
      ]}
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/man-women-table-library_23-2147678959.jpg",
          alt: "Man and women at table in library",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/windows-skyscraper-business-office_1112-1079.jpg",
          alt: "Windows of Skyscraper Business Office",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/analog-city-landscape-with-buildings-daylight_23-2149661428.jpg",
          alt: "Analog city landscape with buildings in daylight",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/low-angle-giant-wheel-with-blue-sky_23-2148311235.jpg",
          alt: "Low angle giant wheel with blue sky",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/lights-branches-traditional-hanukkah-jewish-concept_23-2148716810.jpg",
          alt: "Lights and branches traditional hanukkah jewish concept",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="About Mavira Landscapes"
      description="Based in the heart of Kolkata, Mavira Landscapes specializes in creating tranquil, high-end outdoor spaces. We blend modern architecture with zen philosophy to build environments that invite calm and elegance."
      metrics={[
        {
          value: "15+",
          title: "Projects Completed",
        },
        {
          value: "5.0",
          title: "Customer Rating",
        },
        {
          value: "100%",
          title: "Satisfaction Rate",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer-using-laptop_158595-7049.jpg"
      imageAlt="Our Landscape Team"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      features={[
        {
          title: "Patio Construction",
          description: "Custom patios tailored to your office or home aesthetics.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-courtyard-design_23-2151934193.jpg",
          imageAlt: "Patio Detail",
        },
        {
          title: "Zen Garden Design",
          description: "Peaceful spaces designed to reduce stress and inspire.",
          imageSrc: "http://img.b2bpic.net/free-photo/landscape-courtyard-monastery_1268-15252.jpg",
          imageAlt: "Zen Garden",
        },
        {
          title: "Lighting & Water",
          description: "Elegant fountain setups and architectural lighting solutions.",
          imageSrc: "http://img.b2bpic.net/free-photo/lamp-against-red-brick-wall-night_1339-3095.jpg",
          imageAlt: "Lighting Detail",
        },
      ]}
      title="Our Design Signature"
      description="We don't just build landscapes; we curate experiences."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Installation",
          name: "Office Patio Wall",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/modern-cafe-interior-design-with-wooden-wall-green-wall-grey-chairs_191095-99746.jpg",
        },
        {
          id: "2",
          brand: "Design",
          name: "Zen Meditation Space",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-sitting-lotus-position-morning-fresh-air_1153-3992.jpg",
        },
        {
          id: "3",
          brand: "Build",
          name: "Water Feature Lighting",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/building-night_1127-3369.jpg",
        },
        {
          id: "4",
          brand: "Design",
          name: "Calm Garden Area",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pond_23-2148013427.jpg",
        },
        {
          id: "5",
          brand: "Build",
          name: "Elegant Patio",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-modern-plants-deco_23-2149198591.jpg",
        },
        {
          id: "6",
          brand: "Design",
          name: "Feature Focal Point",
          price: "Custom",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/multiplication-sign-made-with-natural-green-grass-yellow-flowers-isolated_169016-59664.jpg",
        },
      ]}
      title="Signature Installations"
      description="Explore our recent works showcasing elegant features and serene designs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "100+",
          title: "Design Concepts",
          description: "Unique designs delivered.",
          icon: Sparkles,
        },
        {
          id: "m2",
          value: "50+",
          title: "Happy Clients",
          description: "Trusted by local businesses.",
          icon: Award,
        },
        {
          id: "m3",
          value: "24/7",
          title: "Support Access",
          description: "Continuous service availability.",
          icon: Shield,
        },
      ]}
      title="Why Clients Choose Us"
      description="Excellence in landscaping, built on trust and beautiful results."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Arijit Sen",
          handle: "@sen_office",
          testimonial: "Fantastic experience. The office patio feature wall is a stunning focal point.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/crazy-man-funny-expression_1194-3203.jpg",
        },
        {
          id: "2",
          name: "Priya Sharma",
          handle: "@priya_design",
          testimonial: "The zen garden created such a calm atmosphere for my workspace.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-hispanic-expert-explaining-his-idea_1262-16155.jpg",
        },
        {
          id: "3",
          name: "Vikram Das",
          handle: "@vikram_build",
          testimonial: "The fountain and lighting setup makes the entire space elegant and inviting.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/greenhouse-owner-presenting-flowers-options-potential-customer-retailer_158595-7001.jpg",
        },
        {
          id: "4",
          name: "Sneha Roy",
          handle: "@sneha_roy",
          testimonial: "I love the attention to detail in their landscape architecture. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-smiling-woman-garden-dealing-with-flowers_259150-57552.jpg",
        },
        {
          id: "5",
          name: "Anil Gupta",
          handle: "@gupta_ltd",
          testimonial: "Reliable and skilled team. Completed the project on time with 5-star quality.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/real-communication-concept-positive-young-married-couple-mixed-race-friends-enjoys-spare-time-have-fun-talk-each-other_273609-18716.jpg",
        },
      ]}
      showRating={true}
      title="Client Stories"
      description="What our clients say about their experience with Mavira Landscapes."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Do you offer landscaping for offices?",
          content: "Yes, we specialize in high-end office landscape designs in Kolkata.",
        },
        {
          id: "q2",
          title: "How long does a typical project take?",
          content: "Depending on complexity, projects take 2 to 6 weeks.",
        },
        {
          id: "q3",
          title: "Can you handle lighting and water features?",
          content: "Yes, water fountains and architectural lighting are our specialties.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/orders_23-2148013390.jpg"
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Find out more about how we work and build your dream space."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Let's connect"
      title="Ready to landscape your dream space?"
      description="Contact us today to schedule your consultation for an elegant outdoor design."
      buttons={[
        {
          text: "Get a Consultation",
          href: "mailto:info@mavira.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Mavira Landscapes"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Portfolio",
              href: "#portfolio",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Zen Design",
              href: "#",
            },
            {
              label: "Office Patio",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
