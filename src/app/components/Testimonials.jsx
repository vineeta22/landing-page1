const data = [
    { name: 'Ravi', role: 'Operations', quote: 'Autobotwa made messaging reliable.' },
    { name: 'Priya', role: 'Marketing', quote: 'Scheduling saved us dozens of hours.' },
    { name: 'Sameer', role: 'Dev', quote: 'Easy to integrate with Node and MySQL.' }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="container mx-auto py-16">
            <div className="text-center mb-8">
                <h3 className="text-3xl font-semibold">Hear What Our Users Are Saying</h3>
                <p className="text-gray-600 mt-2">Discover varied experiences users share about our app.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {data.map((t, i) => (
                    <div className="card" key={i}>
                        <p className="text-gray-800">“{t.quote}”</p>
                        <div className="mt-4 text-sm text-gray-500">— {t.name}, {t.role}</div>
                    </div>
                ))}
            </div>
        </section>
    )
}
