import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsGallery from "@/components/ProjectsGallery";
import ContactSection from "@/components/ContactSection";

import { getDictionary } from "./dictionaries";
import { Locale } from "@/config/i18n.config";

export default async function Home(
  props: {
    params: Promise<{ lang: string }>;
  }
) {
  const params = await props.params;
  const lang = params.lang as Locale;
  const dict = await getDictionary(lang);

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection data={dict.hero} />
      <AboutSection data={dict.about} />
      <ProjectsGallery data={dict.projectsGallery} />
      <ContactSection data={dict.contact} />
    </main>
  );
}
