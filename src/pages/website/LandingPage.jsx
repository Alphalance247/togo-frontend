import { CustomiseRide, Footer, ForBusiness, Header, Hero, MainLayout, TogoApp } from './components'

const LandingPage = () => {
  return (
    <div className='max-w-screen-lg mx-auto'>
      <MainLayout>
        <Header />
        <Hero />
        <CustomiseRide />
        <ForBusiness />
        <TogoApp />
      </MainLayout>
      <Footer />
    </div>
  )
}

export default LandingPage