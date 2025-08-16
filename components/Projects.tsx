
import React from 'react';
import type { Project } from '../types';

const projects: Project[] = [
  {
    title: 'EC2 Auto Scaling with ALB & CloudWatch Monitoring',
    description: 'Configured an Application Load Balancer (ALB) to route traffic to different EC2 Auto Scaling Groups using URL path-based routing. Deployed infrastructure in public subnets within a VPC to ensure high availability and scalability. Enabled Auto Scaling policies to automatically adjust EC2 instances based on traffic and CPU utilization and set up alerts using Amazon CloudWatch.',
    technologies: ['AWS EC2', 'ALB', 'Auto Scaling', 'CloudWatch', 'VPC', 'S3'],
    imageUrl: 'https://picsum.photos/seed/project1/400/300',
  },
  {
    title: 'CI/CD Pipeline with Jenkins & Docker',
    description: 'A placeholder project demonstrating a fully automated CI/CD pipeline. The pipeline pulls code from GitHub, builds a Docker image, and deploys it to a Kubernetes cluster. This setup ensures rapid and reliable application delivery.',
    technologies: ['Jenkins', 'Docker', 'Kubernetes', 'GitHub', 'Maven'],
    imageUrl: 'https://picsum.photos/seed/project2/400/300',
  },
   {
    title: 'Serverless API with Lambda & API Gateway',
    description: 'Placeholder project for a serverless backend. This project uses AWS Lambda functions exposed via API Gateway to create a scalable, cost-effective API for a web application, demonstrating proficiency in serverless architecture.',
    technologies: ['AWS Lambda', 'API Gateway', 'IAM', 'DynamoDB'],
    imageUrl: 'https://picsum.photos/seed/project3/400/300',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-slate-800 rounded-lg overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 flex flex-col">
    <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
      <p className="text-slate-400 text-sm flex-grow">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map(tech => (
          <span key={tech} className="bg-cyan-900/50 text-cyan-300 text-xs font-semibold px-2.5 py-1 rounded-full">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map(project => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
