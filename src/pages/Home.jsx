import Navbar from "../componente/Navbar";
import Hero from "../componente/Hero";
import VehicleList from "../componente/VehicleList";
import ContactForm from "../componente/ContactForm";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <VehicleList />
            <ContactForm />
        </>
    )
}

export default Home