// const items = [
//     { title: 'Prioritization of Tasks', text: 'Prioritize urgent and important tasks efficiently.' },
//     { title: 'Goal Achievement', text: 'Keep yourself responsible for your tasks.' },
//     { title: 'Tasks Progress Tracker', text: 'Monitor and celebrate task completion easily.' },
//     { title: 'Team Collaboration Hub', text: 'Enhance team productivity and collaborate.' },
//     { title: 'Sync Across Devices', text: 'Access your to-do list anywhere with cross-device sync.' },
//     { title: 'Collaboration Made Easy', text: 'Share tasks and collaborate with colleagues.' }
// ];

// export default function Features() {
//     return (
//         <section id="features" className="container mx-auto py-16">
//             <div className="text-center max-w-3xl mx-auto">
//                 <h3 className="text-3xl font-semibold">Boost productivity with our user-friendly To-Do App.</h3>
//                 <p className="mt-3 text-gray-600">Embrace efficiency with the intuitive design of our To-Do App.</p>
//             </div>

//             <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {items.map((it) => (
//                     <div key={it.title} className="card">
//                         <h4 className="text-lg font-semibold">{it.title}</h4>
//                         <p className="mt-2 text-sm text-gray-600">{it.text}</p>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     )
// }


// src/components/Features.jsx
const items = [
    { title: 'Prioritization of Tasks', text: 'Prioritize urgent and important tasks efficiently.' },
    { title: 'Goal Achievement', text: 'Keep yourself responsible for your tasks.' },
    { title: 'Tasks Progress Tracker', text: 'Monitor and celebrate task completion easily.' },
    { title: 'Team Collaboration Hub', text: 'Enhance team productivity and collaborate.' },
    { title: 'Sync Across Devices', text: 'Access your to-do list anywhere with cross-device sync.' },
    { title: 'Collaboration Made Easy', text: 'Share tasks and collaborate with colleagues.' }
];

export default function Features() {
    return (
        <section id="features" className="container mx-auto py-20">
            <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Boost productivity with our user-friendly To-Do App.</h3>
                <p className="mt-3 text-lg text-slate-500">Embrace efficiency with the intuitive design of our To-Do App.</p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((it) => (
                    <article
                        key={it.title}
                        className="feature-card flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-white/95 border border-white/60"
                        aria-label={it.title}
                    >
                        <div>
                            <h4 className="text-lg md:text-xl font-semibold text-slate-900">{it.title}</h4>
                            <p className="mt-3 text-sm md:text-base text-slate-600">{it.text}</p>
                        </div>

                        {/* small CTA or icon slot — keeps cards equal height */}
                        <div className="mt-6">
                            <span className="inline-block text-sm text-slate-400">Learn more →</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
