import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import References from "@/components/References";
import CallToAction from "@/components/CallToAction";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main>
      <Hero />
      <FadeIn>
        <Features />
      </FadeIn>
      <FadeIn>
        <Services />
      </FadeIn>
      <FadeIn>
        <References />
      </FadeIn>
      <FadeIn>
        <CallToAction />
      </FadeIn>
    </main>
  );
}