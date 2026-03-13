"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { CheckCircle, Clock, MapPin, Phone, Shield, Smartphone, Truck, UtensilsCrossed, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLarge"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Abu Saleh"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Reviews", id: "reviews" },
            { name: "Location", id: "location" }
          ]}
          bottomLeftText="Istanbul, Turkey"
          bottomRightText="+90 501 333 35 02"
        />
      </div>

      <div id="hero" data-section="hero" className="relative w-full overflow-hidden">
        <HeroLogo
          logoText="Fresh Juice, Real Flavor"
          description="Abu Saleh – One of Istanbul's most loved juice spots. Handcrafted fresh juices, premium ingredients, and late-night service to keep you refreshed."
          videoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=6lx9oy"
          videoAriaLabel="Fresh juice preparation video"
          showDimOverlay={true}
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Order Now", href: "tel:+905013333502" }
          ]}
          buttonAnimation="slide-up"
          className="w-full"
          containerClassName="w-full h-screen relative"
          contentContainerClassName="relative z-10 flex flex-col justify-center items-center text-center px-6"
          descriptionClassName="text-lg md:text-xl font-light text-white/90 max-w-2xl mx-auto"
          buttonContainerClassName="flex flex-col md:flex-row gap-4 mt-8"
          buttonClassName="px-8 py-3 md:px-10 md:py-4 rounded-full font-semibold transition-all duration-300"
          mediaWrapperClassName="absolute inset-0 w-full h-full"
          dimOverlayClassName="absolute inset-0 bg-black/40 z-5"
        />
      </div>

      <div id="about" data-section="about" className="bg-gradient-to-b from-[var(--background)] to-[var(--background-accent)]/10">
        <TextSplitAbout
          title="Why Abu Saleh?"
          description={[
            "Abu Saleh is Istanbul's premier destination for fresh, handcrafted juices and premium beverages. With a 4.3-star rating from over 1,871 satisfied customers, we're committed to delivering exceptional flavor and quality.",            "Our secret? Fresh ingredients sourced daily, expert craftsmanship in every blend, generous portions that truly satisfy, and a passion for keeping you refreshed 24/7. Whether you're looking for a quick pick-me-up, a healthy smoothie, or a vibrant fruit cocktail, Abu Saleh delivers an unforgettable juice experience.",            "Located in the heart of Istanbul's Başakşehir district, we offer dine-in, takeaway, contactless delivery, and online ordering to fit your lifestyle."
          ]}
          showBorder={true}
          useInvertedBackground={false}
          buttons={[
            { text: "Call Us: +90 501 333 35 02", href: "tel:+905013333502" }
          ]}
          buttonAnimation="slide-up"
          className="w-full py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-6"
          titleClassName="text-4xl md:text-5xl font-bold mb-8 text-[var(--foreground)]"
          descriptionClassName="text-base md:text-lg text-[var(--foreground)]/80 leading-relaxed space-y-6"
          buttonContainerClassName="flex flex-wrap gap-4 mt-12"
          buttonClassName="px-6 py-3 rounded-full font-semibold"
        />
      </div>

      <div id="menu-products" data-section="menu-products" className="bg-white">
        <ProductCardTwo
          title="Our Menu"
          description="Experience the perfect blend of taste and nutrition. Each drink is crafted with premium ingredients and served with care."
          tag="PREMIUM SELECTION"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            { id: "fresh-juice-1", brand: "Fresh Juices", name: "Orange & Lemon", price: "250 TRY", rating: 4.8, reviewCount: "324", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ewc8zp&_wi=1", imageAlt: "Fresh orange and lemon juice" },
            { id: "fresh-juice-2", brand: "Fresh Juices", name: "Watermelon & Mint", price: "280 TRY", rating: 4.7, reviewCount: "298", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ewc8zp&_wi=2", imageAlt: "Watermelon and mint fresh juice" },
            { id: "fresh-juice-3", brand: "Fresh Juices", name: "Pomegranate & Berry", price: "300 TRY", rating: 4.9, reviewCount: "412", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ewc8zp&_wi=3", imageAlt: "Pomegranate and berry juice" },
            { id: "cocktail-1", brand: "Fruit Cocktails", name: "Tropical Mix", price: "320 TRY", rating: 4.8, reviewCount: "267", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3pb5gw&_wi=1", imageAlt: "Tropical fruit cocktail mix" },
            { id: "cocktail-2", brand: "Fruit Cocktails", name: "Berry Blast", price: "310 TRY", rating: 4.7, reviewCount: "289", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3pb5gw&_wi=2", imageAlt: "Berry blast cocktail" },
            { id: "cocktail-3", brand: "Fruit Cocktails", name: "Sunrise Energy", price: "330 TRY", rating: 4.9, reviewCount: "356", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=3pb5gw&_wi=3", imageAlt: "Sunrise energy cocktail" },
            { id: "smoothie-1", brand: "Smoothies", name: "Strawberry Dream", price: "290 TRY", rating: 4.8, reviewCount: "401", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=x3akgt&_wi=1", imageAlt: "Strawberry dream smoothie" },
            { id: "smoothie-2", brand: "Smoothies", name: "Mango Paradise", price: "310 TRY", rating: 4.7, reviewCount: "345", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=x3akgt&_wi=2", imageAlt: "Mango paradise smoothie" },
            { id: "smoothie-3", brand: "Smoothies", name: "Green Energy", price: "320 TRY", rating: 4.9, reviewCount: "378", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=x3akgt&_wi=3", imageAlt: "Green energy smoothie" },
            { id: "special-1", brand: "Special Mixes", name: "Abu Signature", price: "350 TRY", rating: 4.9, reviewCount: "523", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oth29m&_wi=1", imageAlt: "Abu Saleh signature special mix" },
            { id: "special-2", brand: "Special Mixes", name: "Midnight Blend", price: "360 TRY", rating: 4.8, reviewCount: "289", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oth29m&_wi=2", imageAlt: "Midnight blend special mix" },
            { id: "special-3", brand: "Special Mixes", name: "Vitality Boost", price: "340 TRY", rating: 4.9, reviewCount: "412", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=oth29m&_wi=3", imageAlt: "Vitality boost special mix" }
          ]}
          buttons={[
            { text: "Order Online", href: "tel:+905013333502" }
          ]}
          buttonAnimation="slide-up"
          carouselMode="buttons"
          className="w-full py-16 md:py-24"
          containerClassName="max-w-7xl mx-auto px-6"
          cardClassName="h-full"
          gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          cardBrandClassName="text-sm font-semibold text-[var(--primary-cta)]"
          cardNameClassName="text-lg font-bold text-[var(--foreground)]"
          cardPriceClassName="text-xl font-bold text-[var(--primary-cta)]"
        />
      </div>

      <div id="services" data-section="services" className="bg-[var(--background-accent)]/5">
        <FeatureBento
          title="Our Services"
          description="Abu Saleh offers multiple convenient ways to enjoy our premium juices."
          tag="ALWAYS AVAILABLE"
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          features={[
            {
              title: "Dine-In Experience",              description: "Enjoy our fresh juices in a comfortable, modern setting with premium seating and ambiance.",              bentoComponent: "icon-info-cards",              items: [
                { icon: UtensilsCrossed, label: "Comfortable Seating", value: "Modern Design" },
                { icon: Zap, label: "Quick Service", value: "5-10 Min" },
                { icon: Phone, label: "Social Space", value: "Perfect for Groups" }
              ]
            },
            {
              title: "Takeaway Service",              description: "Grab your favorite drink in minutes and take it with you wherever you go.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Zap, label: "Express Pickup", value: "3-5 Min Ready" },
                { icon: CheckCircle, label: "Quality Guaranteed", value: "Fresh & Cold" },
                { icon: MapPin, label: "Easy Location", value: "Başakşehir" }
              ]
            },
            {
              title: "Contactless Delivery",              description: "Safe, reliable delivery right to your doorstep with zero-contact service.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Truck, label: "Fast Delivery", value: "30-45 Min" },
                { icon: Shield, label: "Safe & Secure", value: "Contactless" },
                { icon: Clock, label: "24/7 Available", value: "Late Night Too" }
              ]
            },
            {
              title: "Online Ordering",              description: "Order conveniently through our systems and customize your drink exactly as you like it.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Smartphone, label: "Mobile Friendly", value: "Easy to Order" },
                { icon: Zap, label: "Quick Payment", value: "Multiple Options" },
                { icon: CheckCircle, label: "Order Tracking", value: "Real-Time Updates" }
              ]
            }
          ]}
          carouselMode="buttons"
          className="w-full py-16 md:py-24"
        />
      </div>

      <div id="reviews" data-section="reviews" className="bg-gradient-to-b from-[var(--background)] via-[var(--secondary-cta)]/3 to-[var(--background)]">
        <TestimonialCardThirteen
          title="Loved by Istanbul"
          description="Join over 1,871 satisfied customers who rate Abu Saleh 4.3 stars. Here's what they're saying:"
          showRating={true}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            { id: "review-1", name: "Ahmet Kaya", handle: "@ahmetkaya_ist", testimonial: "Best fresh juices in Istanbul! The quality is amazing, portions are huge, and the service is incredibly friendly. I visit at least twice a week. Highly recommend!", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=vnf4f3", imageAlt: "Ahmet Kaya smiling" },
            { id: "review-2", name: "Zeynep Demirci", handle: "@zeynep.wellness", testimonial: "Abu Saleh is my go-to spot for healthy refreshment. Their watermelon mint juice is perfection, and being open late is a lifesaver. Premium quality at reasonable prices!", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=600bu2", imageAlt: "Zeynep Demirci smiling" },
            { id: "review-3", name: "Murat Şimşek", handle: "@murat.energy", testimonial: "The smoothies here are incredible! Fresh ingredients, creative flavor combinations, and the staff always remembers your favorite order. This place is special!", rating: 4, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=usnmrt", imageAlt: "Murat Şimşek smiling" },
            { id: "review-4", name: "Elif Öztürk", handle: "@elif.healthy", testimonial: "Love the Abu Signature blend! It's become my favorite pre-workout drink. Great taste, natural ingredients, and they deliver super fast. Five stars!", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=zws2xn", imageAlt: "Elif Öztürk smiling" },
            { id: "review-5", name: "Osman Eren", handle: "@osman.istanbul", testimonial: "Amazing juice bar! The berry blast is my weakness. Staff is super friendly, and they always make sure the quality is perfect every single time.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=4m4uvt", imageAlt: "Osman Eren smiling" },
            { id: "review-6", name: "Ayşe Topçu", handle: "@ayse.fitlife", testimonial: "Perfect healthy option in Başakşehir! The green energy smoothie is my daily ritual. Tasty, nutritious, and the delivery is always on time. Highly satisfied!", rating: 4, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=8d5vki", imageAlt: "Ayşe Topçu smiling" }
          ]}
          carouselMode="buttons"
          className="w-full py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-6"
        />
      </div>

      <div id="faq" data-section="faq" className="bg-[var(--background)]">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Get answers to common questions about Abu Saleh's menu, services, and delivery."
          textboxLayout="default"
          useInvertedBackground={false}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=xb6vwh"
          imageAlt="Abu Saleh juice shop interior"
          mediaPosition="right"
          mediaAnimation="slide-up"
          animationType="smooth"
          faqsAnimation="slide-up"
          faqs={[
            { id: "faq-1", title: "What are your opening hours?", content: "Abu Saleh is open from morning until 4:00 AM. Yes, we're open late! Perfect for late-night juice cravings and early morning needs." },
            { id: "faq-2", title: "Do you use fresh ingredients?", content: "Absolutely! We source premium fresh fruits and vegetables daily. Every juice is made fresh to order, ensuring maximum flavor and nutrition." },
            { id: "faq-3", title: "Can I customize my drink?", content: "Yes! We welcome all customizations. Adjust sweetness, add extra fruits, remove ingredients, or mix flavors. Our expert staff will craft your perfect drink." },
            { id: "faq-4", title: "What is the price range?", content: "Our drinks range from 200-400 TRY depending on size and ingredients. Premium quality at fair prices. We believe fresh, healthy juice should be accessible!" },
            { id: "faq-5", title: "Do you offer delivery?", content: "Yes! We offer contactless delivery within our service area. Order online or call us at +90 501 333 35 02. Delivery typically takes 30-45 minutes." },
            { id: "faq-6", title: "Are your juices healthy?", content: "Definitely! All our juices are made from fresh fruits and vegetables with no added sugars or artificial ingredients. Perfect for fitness enthusiasts and health-conscious customers." }
          ]}
          className="w-full py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-6"
        />
      </div>

      <div id="contact" data-section="contact" className="bg-[var(--card)]">
        <ContactSplitForm
          title="Get in Touch"
          description="Have questions? We'd love to hear from you! Contact Abu Saleh for orders, reservations, or inquiries."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "phone", type: "tel", placeholder: "Your Phone Number", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Your message or order details...", rows: 5, required: true }}
          useInvertedBackground={false}
          mediaPosition="left"
          mediaAnimation="slide-up"
          buttonText="Send Message"
          className="w-full py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-6"
          contentClassName="grid grid-cols-1 md:grid-cols-2 gap-12"
          formCardClassName="flex flex-col justify-center"
          titleClassName="text-3xl md:text-4xl font-bold mb-4"
          descriptionClassName="text-base text-[var(--foreground)]/70 mb-8"
          buttonClassName="mt-6 px-8 py-3 rounded-full font-semibold"
        />
      </div>

      <div id="location" data-section="location" className="bg-[var(--secondary-cta)]/10">
        <ContactSplitForm
          title="Visit Us"
          description="Abu Saleh | Fresh Juice Shop\nPark Mavera, Adnan Menderes Bulvarı, Kayabaşı, Kayaşehir Blv No:18 D:1 Sitesi 1.Kat T5 Blok, 34494 Başakşehir, Istanbul, Turkey\n\nGoogle Plus Code: 4Q9C+GX Başakşehir, Istanbul\nPhone: +90 501 333 35 02\nHours: Open 24/7 (closes at 4:00 AM)\n\nEasy parking available. Close to public transportation. Modern, welcoming atmosphere."
          inputs={[
            { name: "dummy1", type: "hidden", placeholder: "" },
            { name: "dummy2", type: "hidden", placeholder: "" }
          ]}
          useInvertedBackground={false}
          mediaPosition="right"
          mediaAnimation="slide-up"
          buttonText="Get Directions"
          className="w-full py-16 md:py-24"
          containerClassName="max-w-6xl mx-auto px-6"
          contentClassName="grid grid-cols-1 md:grid-cols-2 gap-12"
          formCardClassName="flex flex-col justify-center"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Abu Saleh"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "© 2024 Abu Saleh. All rights reserved.", href: "#" }}
          className="w-full py-8 md:py-12 border-t border-[var(--accent)]/20"
          containerClassName="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6"
        />
      </div>
    </ThemeProvider>
  );
}