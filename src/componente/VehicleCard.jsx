function VehicleCard({ vehicle }) {
    return (
        <div>

            <img src={vehicle.image}
                alt={vehicle.name}
                className="w-full h-56 object-cover" 
                />

            <div className="p-5">
                <h3 className="text-2xl font-bold mb-2">{vehicle.name}</h3>
                <p className="text-zinc-600 mb-2">${vehicle.price}</p>
                <p className="text-red-500 text-xl font-bold mb-4">Ano: {vehicle.year}
                </p>

                <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-zinc-800">
                    Ver Detalhes
                </button>
            </div>

        </div>
    )
}

export default VehicleCard;