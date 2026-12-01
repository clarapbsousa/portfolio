import HomeShell from "@/components/providers/HomeShell";
import HeroSection from "@/components/sections/HeroSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
    return (
        <HomeShell>
            <HeroSection />
            <ExperienceSection />
            <ProjectsSection />
            <ContactSection />
        </HomeShell>
    );
}
