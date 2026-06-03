function Hero() {
    return (
        <section className="bg-zinc-900 text-white h-[500px] flex items-center">

        <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold mb-6">
                Encotre o carro dos seus sonhos com a gente!
            </h2>

            <p className="text-zinc-300 text-lg mb-8 max-w-xl">
                Veiculos de qualidade, preços competitivos e atendimento excepcional. Encontre o carro perfeito para você hoje mesmo!
            </p>

            <button className="bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-lg font-semibold">
                Ver Veículos
            </button>

        </div>

        </section>
    )
}

export default Hero;