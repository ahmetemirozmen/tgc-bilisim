import Hero from "@/components/Hero";
import Hizmetler from "@/components/Hizmetler";
import Hakkimizda from "@/components/Hakkimizda";
import Referanslar from "@/components/Referanslar";
import Iletisim from "@/components/Iletisim";

export default function Home() {
  return (
    <main>
      <Hero />
      <Hizmetler />
      <Hakkimizda />
      <Referanslar />
      <Iletisim />
    </main>
  );
}