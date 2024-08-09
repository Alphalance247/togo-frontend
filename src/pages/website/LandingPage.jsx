import {
  CustomiseRide,
  Footer,
  ForBusiness,
  Header,
  Hero,
  MainLayout,
  TogoApp,
} from "./components";

const LandingPage = () => {
  return (
    <>
      <MainLayout>
        <Header />
        <Hero />
        <CustomiseRide />
        <ForBusiness />
        <TogoApp />
      </MainLayout>
      <Footer />
    </>
  );
};

export default LandingPage;
