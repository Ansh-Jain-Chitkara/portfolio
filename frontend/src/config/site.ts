/**
 * All personal content lives here (sourced from public/resume.pdf).
 * Avatar falls back to the GitHub profile when avatarUrl is empty.
 * The phone number is intentionally NOT shown on the site.
 */
export interface Role {
  title: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string; // Credly badge link
}

export const site = {
  githubUsername: 'Ansh-Jain-Chitkara',
  name: 'Ansh Jain',
  title: 'DevOps / SRE Engineer',
  tagline:
    'I build reliable CI/CD pipelines, Kubernetes platforms and Terraform-managed AWS infrastructure.',
  about:
    'DevOps/SRE Engineer at Accenture with 4+ years of experience (previously TIAA Global Capabilities). ' +
    'I run production Kubernetes on AWS EKS and OpenShift, automate infrastructure with Terraform and Ansible, ' +
    'and lead incident response with strong observability. AWS Certified Solutions Architect – Associate and ' +
    'Certified Kubernetes Administrator.',
  avatarUrl: '', // Empty → GitHub avatar is used.
  location: 'India',
  email: 'anshjain390@gmail.com',
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/Ansh-Jain-Chitkara',
    linkedin: 'https://www.linkedin.com/in/ansh-jain-628a991b6',
    twitter: '',
  },

  experience: [
    {
      title: 'DevOps / SRE Engineer',
      company: 'Accenture',
      period: 'Feb 2025 – Present',
      highlights: [
        'Built and maintained CI/CD pipelines (Jenkins, GitLab CI) with Artifactory and SonarQube — 99% pipeline availability, ~25% faster deployments.',
        'Ran blue-green deployments with automated rollback for zero-downtime releases of production microservices.',
        'Integrated security scanning (Snyk, Prisma Cloud) into CI/CD following shift-left DevSecOps practices.',
        'Managed Kubernetes workloads on AWS EKS and OpenShift: troubleshooting (CrashLoopBackOff, OOMKilled, ImagePullBackOff), resource limits, probes, HPA, node affinity and RBAC.',
        'Provisioned production AWS infrastructure with modular Terraform (EKS, VPC, IAM, S3, DynamoDB), S3 + DynamoDB remote state locking and workspace isolation across dev/staging/prod.',
        'Built Ansible automation for environment replication and server upgrades across RHEL/Ubuntu fleets — ~40% less manual effort.',
        'Deployed Prometheus and Grafana on EKS for per-pod observability, cutting MTTR by ~20%; extended alerting and auto-remediation with Datadog.',
        'Led P1/P2 incident bridges and post-incident RCAs; used AI-assisted log analysis (Amazon Q, Claude) for faster root cause identification.',
        'Drove AWS cost analysis, right-sizing and capacity planning (FinOps).',
      ],
    },
    {
      title: 'DevOps / SRE Engineer',
      company: 'TIAA Global Capabilities',
      period: 'Jul 2022 – Feb 2025',
      highlights: [
        'Built end-to-end Jenkins pipelines (multibranch, shared Groovy libraries) for microservices; contributed reusable stages to the org-wide shared library.',
        'Automated multi-environment AWS provisioning with Terraform (EC2, EKS, VPC, S3, DynamoDB, IAM) — ~35% less manual effort.',
        'Coordinated GitLab and CI tooling upgrades aligned to security advisories with zero production impact.',
        'Led the Sauce Connect Proxy v4 → v5 upgrade, improving tunnel stability and distributed test reliability.',
        'Delivered 24x7 production support with Datadog monitoring and ServiceNow — 97% SLA compliance.',
        'Optimized AWS spend with tagging and right-sizing recommendations for FinOps visibility.',
      ],
    },
  ] satisfies Role[],

  skills: [
    { group: 'Cloud', items: ['AWS EC2', 'EKS', 'VPC', 'S3', 'DynamoDB', 'IAM', 'Lambda', 'CloudWatch', 'Cost Explorer'] },
    { group: 'IaC & Config', items: ['Terraform', 'Ansible', 'Helm', 'CloudFormation'] },
    { group: 'Containers & Orchestration', items: ['Docker', 'Kubernetes', 'OpenShift', 'Argo CD', 'Istio', 'RBAC', 'HPA', 'Network Policies'] },
    { group: 'CI/CD & SCM', items: ['Jenkins', 'GitLab CI', 'GitHub Actions', 'Artifactory', 'SonarQube', 'Snyk', 'Prisma Cloud'] },
    { group: 'Observability', items: ['Datadog', 'Prometheus', 'Grafana', 'CloudWatch', 'Distributed Tracing', 'Sysdig', 'Splunk', 'Dynatrace'] },
    { group: 'Automation & Scripting', items: ['Python', 'Bash', 'Groovy', 'Gradle', 'Serverless Framework', 'Amazon Q', 'Kiro', 'Claude'] },
    { group: 'OS & Tools', items: ['RHEL', 'Ubuntu', 'Linux Administration', 'ServiceNow', 'Jira', 'Confluence', 'Sauce Labs', 'BlazeMeter'] },
    { group: 'SRE Practices', items: ['Incident Management', 'On-call', 'SLA/SLO/SLI', 'MTTR Reduction', 'RCA', 'FinOps', 'Capacity Planning', 'Chaos Engineering'] },
    { group: 'Methodologies', items: ['Agile/Scrum', 'GitOps', 'DevSecOps', 'Blue-Green Deployments', 'Microservices', 'Platform Engineering'] },
  ],

  certifications: [
    // TODO: add Credly badge links in `url`
    { name: 'AWS Certified Solutions Architect – Associate (SAA-C03)', issuer: 'Amazon Web Services', date: 'Jun 2026' },
    { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'CNCF / The Linux Foundation', date: 'Oct 2026' },
  ] as Certification[],

  education: {
    degree: 'B.E. – Computer Science & Engineering',
    school: 'Chitkara University, Chandigarh',
    period: '2018 – 2022',
    note: 'CGPA 9.48',
  },

  awards: [
    'Multiple All-Star Awards at TIAA Global Capabilities for platform reliability, cross-functional collaboration and quality delivery.',
    'Secretary, Toastmasters Club (TIAA) — planned and coordinated 20+ events for 50+ members.',
  ],
};

export type SiteConfig = typeof site;
