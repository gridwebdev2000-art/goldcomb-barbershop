import { getSiteAssets } from '@/lib/assets'
import Preloader from '@/components/Preloader'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Experience from '@/components/Experience'
import Barbers from '@/components/Barbers'
import Gallery from '@/components/Gallery'
import Reviews from '@/components/Reviews'
import Visit from '@/components/Visit'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import WarmSpotlight from '@/components/WarmSpotlight'
import MotionEffects from '@/components/MotionEffects'

export default function Home() {
  const assets = getSiteAssets()

  return (
    <>
      <Preloader />
      <div className="ambient-drift" aria-hidden="true" />
      <WarmSpotlight />
      <div id="scroll-progress" aria-hidden="true" />
      <Header />
      <main id="main-content">
        <Hero hasWebm={assets.hasHeroWebm} hasPoster={assets.hasHeroPoster} />
        <Experience />
        <Barbers barberPhotos={assets.barberPhotos} />
        <Gallery photos={assets.galleryPhotos} />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <ScrollProgress />
      <MotionEffects />
    </>
  )
}
