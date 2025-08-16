
import React from 'react';
import MailIcon from './icons/MailIcon';
import PhoneIcon from './icons/PhoneIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const contactInfo = [
  {
    icon: <MailIcon />,
    label: 'Email',
    value: 'sreelakshmipullagura@gmail.com',
    href: 'mailto:sreelakshmipullagura@gmail.com',
  },
  {
    icon: <PhoneIcon />,
    label: 'Phone',
    value: '+91-7780564470',
    href: 'tel:+917780564470',
  },
  {
    icon: <LinkedInIcon />,
    label: 'LinkedIn',
    value: 'pullagura-sreelakshmi-ba86b122a',
    href: 'https://linkedin.com/in/pullagura-sreelakshmi-ba86b122a',
  },
];

const ContactCard: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}> = ({ icon, label, value, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-slate-800 p-8 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300 group"
  >
    <div className="text-cyan-400 mb-4 inline-block">{icon}</div>
    <h3 className="text-xl font-bold text-white">{label}</h3>
    <p className="text-slate-400 group-hover:text-cyan-300 transition-colors duration-300">{value}</p>
  </a>
);

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-4">Contact Me</h2>
      <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
        Feel free to reach out. I'm always open to discussing new opportunities and projects.
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {contactInfo.map(info => (
          <ContactCard key={info.label} {...info} />
        ))}
      </div>
    </section>
  );
};

export default Contact;
