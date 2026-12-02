import Home from "../Components/Home";
import CoreServices from "../Components/CoreServices";
import Leatest from "../Components/Leatest";
import StatsCounter from "../Components/StatsCounter";
import RecentlyAdded from "../Components/RecentlyAdded";
import FAQSection from "../Components/Faq";
import Review from "../Components/Review";
export default function Services() {
  return (
    <>
      <Home />
      <RecentlyAdded />
      <CoreServices />
      <StatsCounter />
      <Leatest />
      <FAQSection compact />
      <Review compact />
    </>
  );
}
