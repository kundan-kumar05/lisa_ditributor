import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoriesSection from './components/CategoriesSection'
import FeaturedProducts from './components/FeaturedProducts'
import ProductModal from './components/ProductModal'
import AboutSection from './components/AboutSection'
import IndustriesSection from './components/IndustriesSection'
import WhyChooseUs from './components/WhyChooseUs'
import CTASection from './components/CTASection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [preselectedQuoteItem, setPreselectedQuoteItem] = useState('')

  const scrollToSection = useCallback((selector) => {
    const el = document.querySelector(selector)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectCategory = useCallback(
    (categoryId) => {
      setActiveCategory(categoryId)
      scrollToSection('#products')
    },
    [scrollToSection],
  )

  const handleRequestQuote = useCallback(
    (productName = '') => {
      setPreselectedQuoteItem(productName)
      scrollToSection('#contact')
    },
    [scrollToSection],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#334155]">
        <Navbar onRequestQuote={handleRequestQuote} />

        <main>
          <Hero
            onExploreProducts={() => scrollToSection('#products')}
            onRequestQuote={handleRequestQuote}
          />
          <CategoriesSection onSelectCategory={handleSelectCategory} />
          <FeaturedProducts
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onViewDetails={setSelectedProduct}
            onRequestQuote={handleRequestQuote}
          />
          <AboutSection />
          <IndustriesSection />
          <WhyChooseUs />
          <CTASection
            onEnquireNow={() => handleRequestQuote('')}
            onBrowseProducts={() => scrollToSection('#products')}
          />
          <ContactSection preselectedProduct={preselectedQuoteItem} />
        </main>

        <Footer onSelectCategory={handleSelectCategory} />
        <BackToTop />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onRequestQuote={handleRequestQuote}
        />
      </div>
    </MotionConfig>
  )
}
