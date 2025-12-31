'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Work', href: '/work' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-secondary/20 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-secondary group-hover:shadow-[0_0_15px_var(--neon-glow)] transition-all duration-300">
                        {/* Placeholder for profile image, assuming it's in public/ or imported */}
                        <img src="/IMG_8681.JPG" alt="Vivek" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary group-hover:tracking-widest transition-all duration-300">
                        Vivek
                    </span>
                </Link>

                {/* Center Text (Desktop) */}
                <div className="hidden md:flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2 text-yellow-400 font-bold tracking-wider animate-pulse">
                    <Trophy size={18} /> SIH2025 Winner
                </div>

                {/* Desktop Links */}
                <ul className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="relative text-foreground hover:text-secondary transition-colors duration-300 font-medium after:content-[''] after:absolute after:bottom-[-5px] after:left-0 after:w-0 after:h-[2px] after:bg-secondary after:transition-all after:duration-300 hover:after:w-full"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Hamburger Icon */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden text-secondary hover:text-white transition-colors"
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Side Drawer (Glassmorphism) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed top-[73px] right-0 w-[75%] h-[calc(100vh-73px)] bg-background/95 backdrop-blur-xl border-l border-secondary/30 flex flex-col items-center justify-center gap-8 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-2xl font-medium text-foreground hover:text-secondary tracking-wide hover:scale-110 transition-transform duration-300"
                                onClick={toggleMenu}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
