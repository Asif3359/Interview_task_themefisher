import NavigationMenuComp from "./components/navigation";
import BannerComp from "./components/banner";
import AboutSection from "./components/about";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <NavigationMenuComp />
      <div className="container mx-auto min-h-[85vh] sm:min-h-[90vh] flex justify-center items-center px-0 sm:px-4">
        <BannerComp />
      </div>
      <div className="w-full">
        <AboutSection />
      </div>
    </div>
  );
}
