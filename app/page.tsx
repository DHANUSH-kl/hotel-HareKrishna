// app/page.tsx
import Navbar from "@/app/components/Navbar";
import HeroSection from "@/app/components/HeroSection";
import CuratedSpaces from "@/app/components/CuratedSpaces";
import DiningSection from "@/app/components/DiningSection";
import GuestsSection from "@/app/components/GuestsSection";
import StaySection from "@/app/components/StaySection";
import AmenitiesSection from "@/app/components/AmenitiesSection";
import LocationSection from "@/app/components/LocationSection";
import AttractionsSection from "@/app/components/AttractionsSection";
import GallerySection from "@/app/components/GallerySection";
import Footer from "@/app/components/Footer";
import GuestReviewsSection from "@/app/components/GuestReviewsSection";

export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CuratedSpaces />
      <DiningSection />
      <GuestsSection />
      <StaySection />
      <AmenitiesSection />
      <LocationSection />
      <AttractionsSection />
      <GuestReviewsSection />
      <GallerySection />
      <Footer />
    </>
  );
}