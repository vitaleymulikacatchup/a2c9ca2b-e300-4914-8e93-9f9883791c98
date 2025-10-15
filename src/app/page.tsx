"use client";
import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';

const assetMap: { id: string; url: string; alt?: string }[] = [
  { id: "heroImage", url: "https://images.pexels.com/photos/15843275/pexels-photo-15843275.png?auto=compress&cs=tinysrgb&h=650&w=940", alt: "A tranquil view of towering pine and spruce trees in a lush green forest, capturing nature's beauty." },
  { id: "aboutImage", url: "https://images.pexels.com/photos/2694644/pexels-photo-2694644.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", alt: "A vintage bicycle parked by a scenic path in Tallinn during a stunning sunset." }
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal brandName="Estonia Site"/>
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroBillboard
            title="Welcome to Estonia"
            description="Explore the beautiful landscapes and rich culture of Estonia."
            imageSrc={assetMap.find(a => a.id === "heroImage")?.url ?? "/public/images/placeholder.webp"}
            buttons={[{ text: "Learn More", href: "about" }]}
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <TextAbout
            title="Discover Estonia: A Land of History and Innovation"
            buttons={[{ text: "Get Involved", href: "contact" }]}
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
      <div id="blog" data-section="blog" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <BlogCardTwo
            blogs={[
              { id: "1", tags: ["Culture", "Travel"], title: "Exploring Estonia's Historic Sites", excerpt: "Join us as we journey through Estonia's captivating historic locations.", imageSrc: assetMap.find(a => a.id === "aboutImage")?.url ?? "/public/images/placeholder.webp", authorName: "John Doe", date: "20 Jan 2025" },
              { id: "2", tags: ["Nature", "Adventure"], title: "The Best Hiking Trails in Estonia", excerpt: "Discover the most beautiful hiking trails amidst stunning landscapes.", imageSrc: assetMap.find(a => a.id === "aboutImage")?.url ?? "/public/images/placeholder.webp", authorName: "Jane Smith", date: "22 Jan 2025" }
            ]}
            title="Latest Articles"
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
      <div id="faq" data-section="faq" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FaqSplitText
            faqs={[
              { id: "1", title: "What is the capital of Estonia?", content: "The capital of Estonia is Tallinn." },
              { id: "2", title: "What currency is used in Estonia?", content: "The currency used in Estonia is the Euro." }
            ]}
            sideTitle="Frequently Asked Questions"
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Newsletter"
            title="Get in Touch"
            description="Contact us for more information about Estonia."
            inputPlaceholder="Your email address"
            buttonText="Subscribe"
            termsText="We respect your privacy. Unsubscribe anytime."
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterBase
            columns={[
              { title: "Explore", items: [{ label: "About", href: "about" }, { label: "FAQ", href: "faq" }] },
              { title: "Connect", items: [{ label: "Contact", href: "contact" }] }
            ]}
            copyrightText="© 2025 | Estonia Site"
            className="bg-blue-50 text-gray-900"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}