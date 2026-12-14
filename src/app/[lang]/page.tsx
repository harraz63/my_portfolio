import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ProfileSections } from "@/components/sections/profile-sections";
import { Projects } from "@/components/sections/projects";
import { Testimonials } from "@/components/sections/testimonials";
import { Notes } from "@/components/sections/notes";
import { ContactSections } from "@/components/sections/contact-sections";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Testimonials />
      <ProfileSections />
      <Notes />
      <ContactSections />
    </>
  );
}
