export default function Footer() {
    return (
        <footer className="bg-white border-t">
            <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-sm text-gray-600">© {new Date().getFullYear()} TaskHarbor</div>
                <div className="flex items-center gap-6 text-sm">
                    <a className="text-gray-600 hover:text-black" href="#">Privacy</a>
                    <a className="text-gray-600 hover:text-black" href="#">Terms</a>
                    <a className="text-gray-600 hover:text-black" href="#">Contact</a>
                </div>
            </div>
        </footer>
    )
}
