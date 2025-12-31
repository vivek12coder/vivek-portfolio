import { Trophy, Github, Users, Code, Server, Terminal, Cpu } from 'lucide-react';

export default function About() {
    return (
        <div className="container mx-auto px-6 py-12 max-w-6xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center neon-text">
                About Me
            </h1>

            <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                    <div className="relative aspect-square rounded-lg overflow-hidden border border-gray-800">
                        <img
                            src="/IMG_8681.JPG"
                            alt="Vivek Profile"
                            className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-semibold text-secondary">AI/ML Engineer & Cybersecurity Specialist</h2>
                    <p className="text-muted-foreground leading-relaxed text-justify">
                        Results-driven Cybersecurity Specialist with expertise in C, Python, and secure automation workflows.
                        Hackathon winner and active GitHub contributor, with hands-on experience in building AI-driven and LLM-powered solutions for enhanced security.
                        Skilled in Linux environments, wireless penetration testing, and automating processes using tools like n8n.
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-justify">
                        Passionate about integrating cybersecurity practices into modern AI, automation, and cloud environments to deliver scalable, reliable, and future-ready solutions.
                        Highly collaborative, innovative, and committed to advancing secure technology through open-source contributions and cutting-edge research.
                    </p>

                    <a
                        href="/CV.pdf"
                        download
                        className="inline-flex items-center gap-2 px-6 py-3 bg-secondary/10 border border-secondary/50 text-secondary rounded hover:bg-secondary/20 transition-all font-medium"
                    >
                        Download Resume
                    </a>
                </div>
            </div>

            {/* Achievements Grid */}
            <h2 className="text-3xl font-bold mb-8 text-center text-primary">Key Achievements</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                <AchievementCard
                    icon={<Trophy className="w-8 h-8 text-yellow-500" />}
                    title="Winner - SIH 2025 (Hardware)"
                    desc="Built a real-world hardware prototype for PS ID: SIH25204. Evaluated by government & industry experts."
                />
                <AchievementCard
                    icon={<Trophy className="w-8 h-8 text-yellow-500" />}
                    title="Winner - INVERTHON 2025"
                    desc="Led team to victory by developing an innovative tech solution under tight deadlines."
                />
                <AchievementCard
                    icon={<Trophy className="w-8 h-8 text-yellow-500" />}
                    title="Winner - TECHATHON 2024"
                    desc="Secured 1st place with a cutting-edge full-stack project."
                />
                <AchievementCard
                    icon={<Github className="w-8 h-8 text-white" />}
                    title="Open Source Contributor"
                    desc="80+ contributions across Web, AI/ML, and Cybersecurity projects."
                />
                <AchievementCard
                    icon={<Users className="w-8 h-8 text-blue-500" />}
                    title="Google Developer Group"
                    desc="Active member contributing to meetups and collaborative projects."
                />
            </div>

            {/* Skills Categories */}
            <h2 className="text-3xl font-bold mb-8 text-center text-primary">Technical Skills</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <SkillCategory
                    title="AI & Prompt Engineering"
                    icon={<Cpu className="w-6 h-6 text-secondary" />}
                    skills={["Prompt Engineering", "AI Workflows", "LLM Integration", "Model Fine-tuning", "Python"]}
                />
                <SkillCategory
                    title="Full-Stack Web Dev"
                    icon={<Code className="w-6 h-6 text-primary" />}
                    skills={["Next.js", "React", "Node.js", "Express", "TypeScript", "Tailwind CSS"]}
                />
                <SkillCategory
                    title="Cloud & DevOps"
                    icon={<Server className="w-6 h-6 text-purple-500" />}
                    skills={["Google Cloud Platform", "Linux VPS", "CI/CD", "Docker", "Nginx"]}
                />
                <SkillCategory
                    title="Cybersecurity & Linux"
                    icon={<Terminal className="w-6 h-6 text-green-500" />}
                    skills={["Kali Linux", "Penetration Testing", "Wireshark", "Network Security", "Bash Scripting"]}
                />
            </div>
        </div>
    );
}

function AchievementCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
    return (
        <div className="bg-card-bg border-l-4 border-primary p-6 rounded-r-lg hover:bg-white/5 transition-colors">
            <div className="mb-4">{icon}</div>
            <h3 className="font-bold text-lg mb-2 text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
        </div>
    );
}

function SkillCategory({ title, icon, skills }: { title: string, icon: React.ReactNode, skills: string[] }) {
    return (
        <div className="bg-card-bg p-6 rounded-lg border border-white/5">
            <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                {icon}
                <h3 className="text-xl font-semibold text-foreground">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
                {skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white/5 text-secondary text-sm rounded-full border border-secondary/20">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}
