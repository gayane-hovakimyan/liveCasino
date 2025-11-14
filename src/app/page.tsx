import Header from "@/components/header";
import Navbar from "@/components/navbar";
import LiveStreaming from "@/components/liveStreaming";
import Interior from "@/components/interior";
import KeyFeatures from "@/components/keyFeatures";
import OtherGames from "@/components/otherGames";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div >
        <Navbar/>
        <Header/>
        <LiveStreaming />
        <Interior />
        <KeyFeatures />
        <OtherGames />
        <Footer />
    </div>
  );
}
