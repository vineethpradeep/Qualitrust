import Header from "../components/Header/Header";
import AboutUs from "./AboutUs/AboutUs";
import EducationPrograms from "./EducationPrograms/EducationPrograms";
import ServiceSection from "./ServiceSection/ServiceSection";
import HowItWorks from "./HowItWorks/HowItWorks";
import ActivityPrograms from "./ActivityPrograms/ActivityPrograms";
import Gallery from "../components/Gallery/Gallery";
import BlogSection from "../components/BlogSection/BlogSection";
import Testimonial from "../components/Testimonial/Testimonial";
import EnquiryForm from "../components/EnquiryForm/EnquiryForm";
import Newsletter from "../components/Newsletter/Newsletter";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Header />
      <AboutUs />
      <EducationPrograms />
      <ServiceSection />
      <HowItWorks />
      <ActivityPrograms />
      <Gallery />
      <BlogSection />
      <Testimonial />
      <EnquiryForm />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Home;
