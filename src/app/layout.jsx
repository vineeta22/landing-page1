// src/app/layout.jsx
import './globals.css';

export const metadata = {
    title: 'TaskHarbor-style Landing — Autobotwa',
    description: 'Autobotwa — WhatsApp automation for businesses'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
