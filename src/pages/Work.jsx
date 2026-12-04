import CustomCursor from '../components/CustomCursor'
import Navigation from '../components/Navigation'
import WorkArcGallery from '../components/WorkArcGallery'
import SelectedWorkSection from '../components/SelectedWorkSection'
import Footer from '../components/Footer'

function Work() {
  return (
    <div
      className="font-sans antialiased selection:bg-[#EA5211] selection:text-white min-h-screen flex flex-col justify-between"
      style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      <CustomCursor />
      <Navigation />
      <main className="flex-1">
        <WorkArcGallery />
        <SelectedWorkSection />
      </main>
      <Footer />
    </div>
  )
}

export default Work
