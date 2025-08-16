import React from 'react';
import type { SkillCategory } from '../types';
import CodeIcon from './icons/CodeIcon';
import CloudIcon from './icons/CloudIcon';
import NetworkIcon from './icons/NetworkIcon';
import ToolsIcon from './icons/ToolsIcon';
import OsIcon from './icons/OsIcon';
import AutomationIcon from './icons/AutomationIcon';
import EducationIcon from './icons/EducationIcon';
import CertificateIcon from './icons/CertificateIcon';
import TrophyIcon from './icons/TrophyIcon';

const skillCategories: SkillCategory[] = [
  {
    title: 'Developer tools',
    icon: <ToolsIcon />,
    skills: [ { name: 'Git/Git-hub' }, { name: 'Maven' }, { name: 'Jenkins' }, { name: 'Docker' }, { name: 'Kubernetes' } ]
  },
  {
    title: 'Cloud Technologies',
    icon: <CloudIcon />,
    skills: [ { name: 'AWS (EC2, S3, VPC)' }, { name: 'Auto Scaling' }, { name: 'ELB' }, { name: 'ECS Fargate' } ]
  },
  {
    title: 'Monitoring Tools',
    icon: <CodeIcon />,
    skills: [ { name: 'CloudWatch (logs, metrics, alarms)' } ]
  },
  {
    title: 'Networking',
    icon: <NetworkIcon />,
    skills: [ { name: 'OSI & TCP/IP' }, { name: 'Subnetting' }, { name: 'NAT' }, { name: 'Routing' }, { name: 'VPNs' } ]
  },
  {
    title: 'Operating Systems',
    icon: <OsIcon />,
    skills: [ { name: 'Linux' }, { name: 'Ubuntu' } ]
  },
  {
    title: 'Automation',
    icon: <AutomationIcon />,
    skills: [ { name: 'Bash' } ]
  }
];

const educationData = [
    {
        degree: 'Bachelor of Technology in Computer Science Engineering',
        institution: 'G. PULLA REDDY ENGINEERING COLLEGE',
        year: '2024',
        cgpa: '8.25',
    },
    {
        degree: 'Intermediate (MPC)',
        institution: 'SRI CHAITANYA JUNIOR COLLEGE',
        year: '2020',
        cgpa: '9.87',
    },
    {
        degree: '10th Grade',
        institution: 'BHEERAM SREEDHAR REDDY EM SCHOOL',
        year: '2018',
        cgpa: '10.0',
    }
];

const certifications = [
    "Earned certificate in AWS with DevOps – RR Technosoft.",
    "Currently undergoing AWS Cloud training through Tech Mahindra Foundation’s AWS re/Start program to build a career in Cloud and DevOps."
];

const achievements = [
    "Secured 2nd place in Tennikoit (Singles) at GPREC Sports Fest.",
    "Achieved 2nd place in Throwball at KSNR Trophy 2022 (KSRM College)."
];

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-4xl font-bold text-center text-white mb-12">{children}</h2>
);

const SubSectionTitle: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
    <div className="flex justify-center items-center gap-4 mb-12">
        <div className="text-cyan-400">{icon}</div>
        <h3 className="text-3xl font-bold text-white text-center">{children}</h3>
    </div>
);

const SkillCard: React.FC<{ category: SkillCategory }> = ({ category }) => (
  <div className="bg-slate-800 rounded-lg p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300 h-full">
    <div className="text-cyan-400 mb-4">{category.icon}</div>
    <h3 className="text-xl font-bold text-white mb-3">{category.title}</h3>
    <ul className="space-y-2">
      {category.skills.map(skill => (
        <li key={skill.name} className="text-slate-400">{skill.name}</li>
      ))}
    </ul>
  </div>
);

const About: React.FC = () => {
  const summaryPoints = [
    "Good hands-on experience with Linux-based operating systems (Ubuntu, Amazon Linux).",
    "Proficient in Git for version control: cloning, branching, merging, and conflict resolution.",
    "Experience developing and managing CI/CD pipelines in Jenkins.",
    "Created and configured S3 buckets, implementing access logging with AWS CloudTrail.",
    "Familiar with VPC components: Subnets, Route Tables, IGWs, and Security Groups.",
    "Understanding of backup strategies using S3 and recovery with EBS snapshots.",
    "Experience managing IAM users, roles, groups, and permission policies for secure access control."
  ];

  return (
    <section id="about" className="py-20">
      <SectionTitle>About Me</SectionTitle>
      
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <img src="https://picsum.photos/seed/tech/600/400" alt="Tech workspace" className="rounded-lg shadow-2xl"/>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Professional Summary</h3>
          <ul className="space-y-3 list-disc list-inside text-slate-400">
            {summaryPoints.map((point, index) => <li key={index}>{point}</li>)}
          </ul>
        </div>
      </div>

      <SubSectionTitle icon={<ToolsIcon className="h-8 w-8" />}>Technical Skills</SubSectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map(category => (
          <SkillCard key={category.title} category={category} />
        ))}
      </div>

      <div className="mt-24">
        <SubSectionTitle icon={<EducationIcon />}>Education</SubSectionTitle>
        <div className="relative border-l-2 border-cyan-700/50 ml-6 md:ml-0 max-w-2xl mx-auto">
            {educationData.map((edu, index) => (
                <div key={index} className="mb-10 ml-10">
                    <span className="absolute flex items-center justify-center w-8 h-8 bg-cyan-900 rounded-full -left-4 ring-4 ring-slate-900">
                        <EducationIcon className="w-4 h-4 text-cyan-400" />
                    </span>
                    <h4 className="text-xl font-semibold text-white">{edu.degree}</h4>
                    <p className="text-md font-normal text-slate-400">{edu.institution}</p>
                    <time className="block mb-2 text-sm font-normal leading-none text-slate-500">{edu.year} | CGPA: {edu.cgpa}</time>
                </div>
            ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-24 max-w-5xl mx-auto">
          <div>
              <SubSectionTitle icon={<CertificateIcon />}>Certifications</SubSectionTitle>
              <ul className="space-y-4">
                  {certifications.map((cert, index) => (
                      <li key={index} className="bg-slate-800 p-4 rounded-lg flex items-center gap-4 transform hover:-translate-y-1 transition-transform duration-300">
                          <CertificateIcon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                          <span className="text-slate-300">{cert}</span>
                      </li>
                  ))}
              </ul>
          </div>
           <div>
              <SubSectionTitle icon={<TrophyIcon />}>Achievements</SubSectionTitle>
               <ul className="space-y-4">
                  {achievements.map((ach, index) => (
                      <li key={index} className="bg-slate-800 p-4 rounded-lg flex items-center gap-4 transform hover:-translate-y-1 transition-transform duration-300">
                          <TrophyIcon className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                          <span className="text-slate-300">{ach}</span>
                      </li>
                  ))}
              </ul>
          </div>
      </div>

    </section>
  );
};

export default About;