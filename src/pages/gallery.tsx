import GalleryHeader from '@/components/gallery/GalleryHeader';
import MasonryGallery from '@/components/gallery/MasonryGallery';
import VideoShowcase from '@/components/gallery/VideoShowcase';
import TestimonialsCarousel from '@/components/gallery/TestimonialsCarousel';
import RatingsBar from '@/components/gallery/RatingsBar';
import InstagramFeed from '@/components/gallery/InstagramFeed';
import RatingsTicker from '@/components/gallery/RatingsTicker';
import GuestExperienceCTA from '@/components/gallery/GuestExperienceCTA';

export default function GalleryPage() {
  return (
    <>
      <title>Gallery & Reviews — The Salted Olive</title>
      <meta
        name="description"
        content="Explore The Salted Olive's gallery of signature dishes, stunning interiors, cocktails, and events. Read guest testimonials and see why we're Delhi's most awarded fine dining restaurant."
      />

      <GalleryHeader />
      <MasonryGallery />
      <VideoShowcase />
      <RatingsTicker />
      <TestimonialsCarousel />
      <RatingsBar />
      <InstagramFeed />
      <GuestExperienceCTA />
    </>
  );
}
