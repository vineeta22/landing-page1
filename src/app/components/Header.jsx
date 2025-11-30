// src/components/Header.jsx
export default function Header() {
    return (
        <header className="bg-white/80 backdrop-blur-sm border-b sticky top-0 z-40">
            <div className="container mx-auto h-16 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-gradient-to-br from-brand to-indigo-400 flex items-center justify-center text-white font-bold">T</div>
                    <div className="text-base font-semibold">TaskHarbor</div>
                </div>

                <nav className="hidden md:flex items-center gap-6 text-sm">
                    <a href="#features" className="text-gray-600 hover:text-black">Features</a>
                    <a href="#testimonials" className="text-gray-600 hover:text-black">Testimonials</a>
                    <a href="#pricing" className="text-gray-600 hover:text-black">Pricing</a>
                    <button className="btn btn-primary">Sign Up</button>
                </nav>

                <div className="md:hidden">
                    <button className="text-sm px-3 py-2 border rounded">Menu</button>
                </div>
            </div>
        </header>
    );
}
