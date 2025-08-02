import {
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Mail,
  FileText,
} from "lucide-react";

const Hero = ({ data }) => {
  const { personal } = data;

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-neutral-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full mx-auto mb-6 flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {personal.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
          {personal.name}
        </h1>

        <h2 className="text-xl md:text-2xl text-primary-400 mb-6">
          {personal.title}
        </h2>

        <p className="text-lg text-neutral-300 mb-12 max-w-2xl mx-auto">
          {personal.subtitle}
        </p>

        <div className="flex justify-center items-center flex-wrap gap-4 mb-12">
          {Object.entries(personal.social).map(([platform, url]) => {
            const Icon = socialIcons[platform];
            if (!Icon) return null;

            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary-500/20 transition-colors duration-300"
              >
                <Icon size={18} />
              </a>
            );
          })}
          <a
            href={`mailto:${personal.email}`}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-primary-500/20 transition-colors duration-300"
          >
            <Mail size={18} />
          </a>

          {/* CV Button */}
          <a
            href={personal.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2 border border-primary-500 bg-transparent hover:bg-primary-500 text-white rounded-full transition-colors duration-300 ml-4"
          >
            <FileText size={16} />
            <span className="text-sm">View CV</span>
          </a>
        </div>

        <div className="flex flex-col items-center">
          <p className="text-neutral-400 mb-2">Scroll to explore</p>
          <ChevronDown size={20} className="text-neutral-400" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
