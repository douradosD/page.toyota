import VehicleCard from "./VehicleCard";
import vehicles from "../data/vehicles";

function VehicleList() {
    return (
        <section className="max-w7x1 mx-auto px-6 py-16 ">

            <h2 className="text-4x1 font-bold mb10 text-center mb-10 ">
                veiculos disponiveis
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {vehicles.map((vehicle) => (
                    <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                    />
                ))}
            </div>



        </section>
    );
}

export default VehicleList;

