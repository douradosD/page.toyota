function ContactForm() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-16">
            <h1 className="text-4xl font-bold mb-8">Entre em Contato</h1>

            <form className="space-y-4">
                <input
                    type="text"
                    placeholder="Seu nome"
                    className="w-full border p-3 rounded-lg"
                />

                <input
                    type="email"
                    placeholder="Seu email"
                    className="w-full border p-3 rounded-lg"
                />

                <textarea
                    placeholder="Sua mensagem"
                    rows="5"
                    className="w-full border p-3 rounded-lg"
                />

                <button className="bg-red-500 text-white px-6 py-3 rounded-lg">
                    Enviar
                </button>
            </form>
        </section>
    );
}

export default ContactForm;