import HeroSlider from '../components/home/HeroSlider'
import usePageTitle from '../hooks/usePageTitle'
import {
  AboutPreview,
  BannerSection,
  Categories,
  FeaturedProducts,
  GalleryPreview,
  Testimonials,
  TrustMarquee,
  WhyChooseUs,
} from '../components/home/HomeSections'

export default function Home() {
  usePageTitle()

  return (
    <>
      <HeroSlider />
      <TrustMarquee />
      <Categories />
      <FeaturedProducts />
      <BannerSection />
      <AboutPreview />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
    </>
  )
}
