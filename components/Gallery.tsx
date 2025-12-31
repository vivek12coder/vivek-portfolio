"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
    "/achivement img/IMG_8680.JPG",
    "/achivement img/ducat.jpg",
    "/achivement img/DSC05567 (1).JPG",
    "/achivement img/DSC05470 (1).JPG",
    "/achivement img/1762109220202.jpg",
    "/achivement img/1746213318561.jpg",
    "/achivement img/1738417738772.jpg",
    "/achivement img/1729427829724.jpg",
    "/achivement img/1729280690101.jpg",
];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary neon-text">
                    Life & Achievements
                </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {images.map((src, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative h-64 md:h-80 overflow-hidden rounded-xl border border-white/10 shadow-lg cursor-pointer transition-all hover:border-secondary/50 hover:shadow-secondary/20"
                        onClick={() => setSelectedImage(src)}
                    >
                        <Image
                            src={src}
                            alt={`Gallery Image ${index + 1}`}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <p className="text-white font-medium tracking-wider">View Full</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl h-[80vh]"
                        >
                            <Image
                                src={selectedImage}
                                alt="Full screen gallery item"
                                fill
                                className="object-contain"
                            />
                            <button
                                className="absolute top-4 right-4 text-white hover:text-secondary mb-4 z-50 text-xl font-bold bg-black/50 rounded-full w-10 h-10 flex items-center justify-center border border-white/20"
                                onClick={() => setSelectedImage(null)}
                            >
                                ✕
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
