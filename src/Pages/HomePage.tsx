import AboutUsSection from "../components/HomepageComponents/AboutUs";
import Footer from "../components/HomepageComponents/Footer";
import HeroSection from "../components/HomepageComponents/HeroSection";
import HowToDownloadSection from "../components/HomepageComponents/HowToDownload";
import OurServicesSection from "../components/HomepageComponents/OurService";
import { Helmet } from "react-helmet-async";

/**
 * HomePage component renders the main homepage of the Umuziki Gatolika app.
 * It consists of a HeroSection, AboutUsSection, OurServicesSection, HowToDownloadSection, and a Footer.
 */
export default function HomePage() {
  return (
    <>
    <Helmet>
      <title>Home - Umuziki Gatolika</title>
      <link rel="canonical" href="https://umuzikigatolika.com/" />
      <meta property="og:title" content="Popular Catholic Songs  Umuziki Gatolika" />
        <meta property="og:description" content="Discover Catholic songs and choirs from Rwanda." />
        <meta property="og:url" content="https://umuzikigatolika.com" />
      <meta
        name="description"
        content="Discover Umuziki Gatolika, the premier platform for Catholic music enthusiasts. Explore, share, and celebrate sacred music with our vibrant community."
      />
    </Helmet>
      <HeroSection />
      <AboutUsSection />
      <OurServicesSection />    
      <HowToDownloadSection />
      <Footer />
    </>
  )
}
