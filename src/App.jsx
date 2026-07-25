import Header from "./components/Header.jsx";
import HeroSlider from "./components/HeroSlider.jsx";
import Hero from "./components/Hero.jsx";
import ClassSchedule from "./components/ClassSchedule.jsx";
import Trainers from "./components/Trainers.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Footer from "./components/Footer.jsx";
import CoachAssistant from "./components/CoachAssistant.jsx";

export default function App() {
  return (
    <div>
      <Header />
      <HeroSlider />
      <Hero />
      <ClassSchedule />
      <Trainers />
      <Testimonials />
      <Footer />
      <CoachAssistant />
    </div>
  );
}
