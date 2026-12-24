import { Mail, MessageCircle } from "lucide-react";
import { CONTACT } from "../../config/contact";

const socialLinks = [
  {
    name: "Email",
    icon: <Mail className="w-5 h-5" />,
    url: CONTACT.emailHref,
    external: false,
    color: "hover:bg-red-500",
  },
  {
    name: "WhatsApp",
    icon: <MessageCircle className="w-5 h-5" />,
    url: CONTACT.whatsappHref,
    external: true,
    color: "hover:bg-green-500",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <h3 className="text-2xl font-semibold text-gray-800">
        Connect Directly
      </h3>
      <div className="flex space-x-4">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            {...(social.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className={`p-3 rounded-full bg-white shadow-md transition-all duration-300 ${social.color} hover:text-white hover:scale-110`}
            aria-label={social.name}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
