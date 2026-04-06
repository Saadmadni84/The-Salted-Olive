import ContactSection from '@/components/contact/ContactSection';
import MapEmbed from '@/components/contact/MapEmbed';
import NewsletterSection from '@/components/contact/NewsletterSection';
import AppDownloadSection from '@/components/contact/AppDownloadSection';

export default function ContactPage() {
  return (
    <>
      <title>Contact Us — The Salted Olive | Delhi's Finest Italian-Fusion Restaurant</title>
      <meta
        name="description"
        content="Get in touch with The Salted Olive. Visit us at DLF Emporio, Vasant Kunj, New Delhi. Call +91 11 4567 8900 or WhatsApp us for reservations and enquiries."
      />
      <ContactSection />
      <MapEmbed />
      <NewsletterSection />
      <AppDownloadSection />
    </>
  );
}
