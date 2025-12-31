import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: "OpenGeek Tech Community Admin Panel",
        desc: "Designed and developed a secure, responsive Admin Panel. Features role-based access control, scalable architecture, and industry-grade security practices.",
        tags: ["React", "Node.js", "Security", "Admin UI"],
        link: "https://community.opengeek.in/"
    },
    {
        title: "InvertisPrep (INVERTHON 2025)",
        desc: "Cybersecurity Head & Testing Expert. Secured the platform through penetration testing and vulnerability assessments using Kali Linux, Burp Suite, and Wireshark.",
        tags: ["Cybersecurity", "Pen Testing", "Kali Linux", "Burp Suite"],
        link: "https://www.invertisprep.in/"
    },
    {
        title: "Legal AI - Full Stack Web App",
        desc: "AI-powered legal assistant with FastAPI backend and React (TypeScript) frontend. Features legal Q&A, document analysis, and Gemini API integration.",
        tags: ["FastAPI", "React", "TypeScript", "Gemini API"],
        link: "https://lawai-frontend-ten.vercel.app/"
    },
    {
        title: "Real-Time Invisibility Cloak",
        desc: "Real-time computer vision project using Python & OpenCV. Implemented HSV color detection and background replacement for an invisibility effect.",
        tags: ["Python", "OpenCV", "Computer Vision"],
        link: "#" // Placeholder if no live link
    },
    {
        title: "Network Packet Sniffer",
        desc: "Command-line packet sniffer using Python & Scapy. Monitors live traffic, identifies protocols (TCP, UDP), logging metadata, and BPF filtering support.",
        tags: ["Python", "Scapy", "Networking"],
        link: "#"
    },
    {
        title: "Number Guesser Game",
        desc: "Interactive GUI game using Python & Tkinter. Features real-time feedback, attempt tracking, best-score saving, and sound effects.",
        tags: ["Python", "Tkinter", "GUI"],
        link: "#"
    }
];

export default function Work() {
    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center neon-text">
                My Projects
            </h1>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
                A collection of my work in Full Stack Development, AI/ML, and Cybersecurity.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="group relative bg-card-bg border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] flex flex-col">
                        <div className="p-6 flex-1 flex flex-col">
                            <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-muted-foreground text-sm mb-6 flex-1">
                                {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 text-xs bg-white/5 text-secondary border border-secondary/10 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto">
                                <Link
                                    href={project.link}
                                    target="_blank"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-white transition-colors"
                                >
                                    View Project <ExternalLink size={16} />
                                </Link>
                            </div>
                        </div>
                        {/* Hover overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
