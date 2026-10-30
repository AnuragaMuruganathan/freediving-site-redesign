import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { WhyUs } from "@/components/sections/WhyUs";
import { Courses } from "@/components/sections/Courses";
import { Safety } from "@/components/sections/Safety";
import { School } from "@/components/sections/School";
import { Community } from "@/components/sections/Community";
import { JournalContact } from "@/components/sections/JournalContact";
import { CourseDrawer } from "@/components/CourseDrawer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <WhyUs />
        <Courses />
        <Safety />
        <School />
        <Community />
        <JournalContact />
      </main>
      <CourseDrawer />
    </>
  );
}
