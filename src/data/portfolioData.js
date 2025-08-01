// Dynamic portfolio data - easily customizable
export const portfolioData = {
  personal: {
    name: "Soham Parik",
    title: "DevOps Engineer",
    subtitle: "Cloud Infrastructure & Automation Specialist",
    email: "sohamparik111@gmail.com",
    phone: "+91 9075956603",
    location: "Pune, India",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    website: "https://yourwebsite.com"
  },
  
  about: {
    summary: "Passionate DevOps Engineer with 5+ years of experience in cloud infrastructure, CI/CD pipelines, and automation. Specialized in AWS, Kubernetes, and Infrastructure as Code. Committed to improving development workflows and system reliability.",
    highlights: [
      "5+ years in DevOps and Cloud Infrastructure",
      "Expert in AWS, Azure, and GCP platforms",
      "Kubernetes and Docker containerization specialist",
      "Infrastructure as Code (Terraform, CloudFormation)",
      "CI/CD pipeline design and implementation"
    ]
  },

  skills: {
    cloud: [
      { name: "AWS", level: 90, icon: "☁️" },
      { name: "Azure", level: 85, icon: "🌐" },
      { name: "Google Cloud", level: 80, icon: "☁️" }
    ],
    devops: [
      { name: "Docker", level: 95, icon: "🐳" },
      { name: "Kubernetes", level: 90, icon: "⚙️" },
      { name: "Jenkins", level: 85, icon: "🔧" },
      { name: "GitLab CI", level: 88, icon: "🦊" }
    ],
    infrastructure: [
      { name: "Terraform", level: 92, icon: "🏗️" },
      { name: "Ansible", level: 85, icon: "📋" },
      { name: "Helm", level: 80, icon: "⚓" },
      { name: "Prometheus", level: 85, icon: "📊" }
    ],
    programming: [
      { name: "Python", level: 88, icon: "🐍" },
      { name: "Bash", level: 90, icon: "💻" },
      { name: "Go", level: 75, icon: "🔷" },
      { name: "YAML", level: 95, icon: "📄" }
    ]
  },

  experience: [
    {
      id: 1,
      title: "Senior DevOps Engineer",
      company: "Tech Corp",
      period: "2022 - Present",
      location: "Remote",
      description: "Leading cloud infrastructure initiatives and automation projects",
      achievements: [
        "Reduced deployment time by 70% through CI/CD optimization",
        "Managed Kubernetes clusters serving 1M+ daily users",
        "Implemented Infrastructure as Code reducing manual errors by 90%",
        "Led migration of 50+ microservices to cloud-native architecture"
      ],
      technologies: ["AWS", "Kubernetes", "Terraform", "Jenkins", "Python"]
    },
    {
      id: 2,
      title: "DevOps Engineer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      location: "San Francisco, CA",
      description: "Built and maintained CI/CD pipelines and cloud infrastructure",
      achievements: [
        "Designed and implemented automated deployment pipelines",
        "Reduced infrastructure costs by 40% through optimization",
        "Established monitoring and alerting systems",
        "Mentored junior developers on DevOps best practices"
      ],
      technologies: ["Docker", "GitLab CI", "AWS", "Ansible", "Grafana"]
    },
    {
      id: 3,
      title: "Systems Administrator",
      company: "Enterprise Solutions",
      period: "2019 - 2020",
      location: "New York, NY",
      description: "Managed on-premise and cloud infrastructure",
      achievements: [
        "Maintained 99.9% uptime for critical systems",
        "Automated routine tasks reducing manual work by 60%",
        "Implemented backup and disaster recovery procedures",
        "Collaborated with development teams on deployment strategies"
      ],
      technologies: ["Linux", "VMware", "PowerShell", "Nagios", "MySQL"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "Multi-Cloud Kubernetes Platform",
      description: "Designed and implemented a multi-cloud Kubernetes platform supporting AWS, Azure, and GCP with automated failover and load balancing.",
      technologies: ["Kubernetes", "Terraform", "Helm", "Istio", "ArgoCD"],
      highlights: [
        "99.99% uptime across multiple cloud providers",
        "Automated disaster recovery and failover",
        "Cost optimization saving 35% on cloud expenses",
        "GitOps workflow with ArgoCD"
      ],
      github: "https://github.com/yourusername/multi-cloud-k8s",
      demo: "https://demo.yourproject.com"
    },
    {
      id: 2,
      title: "CI/CD Pipeline Automation",
      description: "Built comprehensive CI/CD pipelines with automated testing, security scanning, and deployment across multiple environments.",
      technologies: ["Jenkins", "Docker", "SonarQube", "Trivy", "Slack"],
      highlights: [
        "Reduced deployment time from 2 hours to 15 minutes",
        "Integrated security scanning and compliance checks",
        "Automated rollback mechanisms",
        "Real-time notifications and monitoring"
      ],
      github: "https://github.com/yourusername/cicd-automation"
    },
    {
      id: 3,
      title: "Infrastructure Monitoring Stack",
      description: "Implemented comprehensive monitoring and observability stack using Prometheus, Grafana, and ELK stack.",
      technologies: ["Prometheus", "Grafana", "Elasticsearch", "Kibana", "Fluentd"],
      highlights: [
        "Real-time infrastructure monitoring",
        "Custom alerting rules and dashboards",
        "Log aggregation and analysis",
        "Performance optimization insights"
      ],
      github: "https://github.com/yourusername/monitoring-stack"
    }
  ],

  certifications: [
    {
      name: "AWS Certified DevOps Engineer - Professional",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-123456789",
      logo: "🏆"
    },
    {
      name: "Certified Kubernetes Administrator (CKA)",
      issuer: "Cloud Native Computing Foundation",
      date: "2022",
      credentialId: "CKA-987654321",
      logo: "⚙️"
    },
    {
      name: "HashiCorp Certified: Terraform Associate",
      issuer: "HashiCorp",
      date: "2022",
      credentialId: "HC-654321987",
      logo: "🏗️"
    },
    {
      name: "Azure DevOps Engineer Expert",
      issuer: "Microsoft",
      date: "2021",
      credentialId: "MS-456789123",
      logo: "🌐"
    }
  ]
};
