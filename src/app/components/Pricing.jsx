export default function Pricing() {
    return (
        <section id="pricing" className="container mx-auto py-16">
            <div className="text-center mb-8">
                <h3 className="text-3xl font-semibold">Flexible Plans to Grow with Your Business</h3>
                <p className="text-gray-600 mt-2">Scalable solutions for every journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="card text-center">
                    <div className="text-lg font-semibold">Pro Task Manager</div>
                    <div className="mt-2 text-gray-500">$100 <span className="text-sm">/month</span></div>
                    <ul className="mt-4 text-sm text-gray-600 space-y-2">
                        <li>Basic task management</li>
                        <li>Limited collaboration</li>
                    </ul>
                    <button className="mt-6 btn btn-primary">Get Started</button>
                </div>

                <div className="card text-center border-2 border-indigo-50">
                    <div className="text-lg font-semibold">Premium</div>
                    <div className="mt-2 text-gray-500">$150 <span className="text-sm">/month</span></div>
                    <ul className="mt-4 text-sm text-gray-600 space-y-2">
                        <li>Advanced features</li>
                        <li>Team collaboration</li>
                    </ul>
                    <button className="mt-6 btn btn-primary">Get Started</button>
                </div>

                <div className="card text-center">
                    <div className="text-lg font-semibold">Enterprise</div>
                    <div className="mt-2 text-gray-500">Custom</div>
                    <ul className="mt-4 text-sm text-gray-600 space-y-2">
                        <li>SSO & security</li>
                        <li>Dedicated support</li>
                    </ul>
                    <button className="mt-6 btn btn-primary">Contact Sales</button>
                </div>
            </div>
        </section>
    )
}
