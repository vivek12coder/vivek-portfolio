'use client';

import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Instagram, Send } from 'lucide-react';

export default function Contact() {
    const [status, setStatus] = useState<null | 'sending' | 'success' | 'error'>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus('sending');

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/xkgjarnv", {
                method: "POST",
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus('success');
                form.reset();
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    }

    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl flex flex-col items-center justify-center min-h-[85vh]">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center neon-text">
                Get In Touch
            </h1>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
                Have a project in mind or want to collaborate? Feel free to reach out.
            </p>

            <div className="grid md:grid-cols-2 gap-12 w-full max-w-4xl">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="bg-card-bg p-8 rounded-xl border border-white/5 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Email</h3>
                                <p className="text-muted-foreground">vishwakarmavivekkumar973@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Phone</h3>
                                <p className="text-muted-foreground">(+91) 9792130770</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-center md:justify-start">
                        <SocialLink href="https://github.com/vivek12coder" icon={<Github size={24} />} />
                        <SocialLink href="https://www.linkedin.com/in/vivek-vishwakarma-953697321" icon={<Linkedin size={24} />} />
                        <SocialLink href="https://instagram.com/vivek_vish22" icon={<Instagram size={24} />} />
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-card-bg p-8 rounded-xl border border-white/5 backdrop-blur-sm">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-foreground"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-foreground"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                            <textarea
                                name="message"
                                required
                                rows={4}
                                className="w-full px-4 py-3 bg-black/20 border border-white/10 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-foreground resize-none"
                                placeholder="Your project details..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full py-4 bg-gradient-to-r from-primary to-blue-600 rounded-lg font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {status === 'sending' ? 'Sending...' : <>Send Message <Send size={18} /></>}
                        </button>

                        {status === 'success' && (
                            <p className="text-green-400 text-center text-sm bg-green-400/10 py-2 rounded">Message sent successfully!</p>
                        )}
                        {status === 'error' && (
                            <p className="text-red-400 text-center text-sm bg-red-400/10 py-2 rounded">Failed to send message. Please try again.</p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

function SocialLink({ href, icon }: { href: string, icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-white/10 hover:text-white hover:scale-110 transition-all duration-300"
        >
            {icon}
        </a>
    );
}
