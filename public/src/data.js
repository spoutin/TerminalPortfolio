export const portfolioData = {
  user: {
    name: 'Andrew Black',
    title: 'Senior DevOps Engineer / DevOps Team Lead',
    company: 'Bell',
    location: 'Milton, Ontario, Canada',
    email: 'ablack@spoutin.org',
    github: 'https://github.com/spoutin',
    linkedin: 'https://www.linkedin.com/in/andrew-black-aa4964160/'
  },

  bio: 'Senior DevOps Engineer & Team Lead with over 15 years of experience in telecommunications, distributed systems, platform engineering, and technical leadership. Specializing in Kubernetes/OpenShift, CI/CD automation, zero-trust secrets management with Vault, and high-scale Network Charging architectures.',

  prompt: {
    user: 'ablack',
    host: 'macbook',
    cwd: '~',
    branch: 'main'
  },

  files: {
    'resume.pdf': {
      type: 'file',
      download: 'assets/resume.pdf',
      content: [
        '================================================================================',
        '                                 ANDREW BLACK',
        '================================================================================',
        'Role:     Senior DevOps Engineer / DevOps Team Lead @ Bell',
        'Location: Milton, Ontario, Canada',
        'Email:    ablack@spoutin.org',
        'GitHub:   https://github.com/spoutin',
        'LinkedIn: https://www.linkedin.com/in/andrew-black-aa4964160/',
        '',
        '--------------------------------------------------------------------------------',
        'SUMMARY',
        '--------------------------------------------------------------------------------',
        'Senior DevOps Engineer & Team Lead with over 15 years of technical leadership,',
        'telecommunications, distributed systems, and platform engineering experience.',
        'Specializing in Kubernetes/OpenShift, CI/CD automation, zero-trust secrets',
        'management with Vault, and high-scale Network Charging architectures.',
        '',
        '--------------------------------------------------------------------------------',
        'PROFESSIONAL EXPERIENCE',
        '--------------------------------------------------------------------------------',
        'Senior DevOps Engineer / DevOps Team Lead | Bell (2019 - Present)',
        '• Led a team of 6 DevOps engineers, providing technical direction, mentorship,',
        '  and performance guidance.',
        '• Owned the architecture of a large-scale Network Charging solution, ensuring',
        '  reliability, scalability, and performance.',
        '• Designed and built CI/CD pipelines (GitLab CI & ArgoCD) enabling efficient,',
        '  automated delivery for multiple development teams.',
        '• Architected and deployed all team-owned databases (MongoDB, PostgreSQL) and',
        '  event-streaming systems (Kafka, RabbitMQ).',
        '• Ensured end-to-end security across all components; implemented code fixes to',
        '  mitigate vulnerabilities including XSS, SQL injection, and XML-based attacks.',
        '• Provided Level 3 on-call support for all Network Charging platforms, handling',
        '  high-severity production incidents.',
        '• Developed production-grade code in Golang, Python, and JavaScript.',
        '• Administered and optimized OpenShift clusters (Operators, policies, ingress,',
        '  logging, and platform components).',
        '• Fully automated certificate lifecycle management using Cert-Manager and',
        '  HashiCorp Vault for OpenShift clusters, and VaultBot + Vault for VMs.',
        '',
        'Senior Manager – Software Development | Bell (2016 - 2019)',
        '• Built and led a cross-functional team of 16 Java developers, QA engineers,',
        '  Scrum Masters, and DevOps engineers.',
        '• Established a high-performing engineering organization consistently delivering',
        '  production-quality software.',
        '• Introduced and embedded Agile/Scrum best practices, improving collaboration,',
        '  velocity, and delivery predictability.',
        '• Defined and implemented DevOps practices ensuring automated CI/CD tooling and',
        '  infrastructure across all environments.',
        '• Designed end-to-end delivery processes (DoD, DoR, quality gates, release flows).',
        '• Developed a robust Serenity-based automated testing framework to enforce',
        '  quality and reliable test coverage.',
        '',
        'Senior Manager – Operations | Bell (2011 - 2016)',
        '• Led a 20+ person cross-site engineering and operations team across Montreal',
        '  and Toronto covering system support, engineering, and software development.',
        '• Accountable for availability and performance of Bell Wireless Data Charging &',
        '  Prepaid infrastructure, supporting ~$700M in annual revenue at peak.',
        '• Drove a multi-year reliability improvement initiative, increasing system',
        '  availability from <99% to 99.99% through Lean, Six Sigma, and Kaizen methods.',
        '• Managed an annual capital budget exceeding $20M, prioritizing investments for',
        '  stability and long-term value.',
        '• Successfully led a $50M modernization program to replace aging Prepaid system',
        '  (over 2 years with 30+ person cross-functional team), seamlessly migrating',
        '  3 million subscribers with zero downtime.',
        '',
        'Team Lead | Bell Mobility (2009 - 2011)',
        '• Direct report manager for 6 technical staff located in Montreal and Toronto.',
        '• Managed major system outages, SLA vendor management, and process improvements',
        '  improving team efficiency and customer satisfaction.',
        '',
        '--------------------------------------------------------------------------------',
        'TECHNICAL SKILLS',
        '--------------------------------------------------------------------------------',
        '• Cloud & Containers:   OpenShift, Kubernetes, Docker, Docker Swarm, VMware, RedHat Linux',
        '• CI/CD & GitOps:       GitLab CI, ArgoCD, Jenkins, Helm, Kustomize',
        '• Security & Secrets:   HashiCorp Vault, Cert-Manager, VaultBot, PKI, Zero-Trust',
        '• Languages & Script:   Golang, Python, JavaScript, Bash, SQL, Perl',
        '• Databases & Stream:   MongoDB, PostgreSQL, Kafka, RabbitMQ, Redis, InfluxDB',
        '• Networking & Telco:   TCP/UDP, Diameter / Radius, DNS',
        '',
        '--------------------------------------------------------------------------------',
        'EDUCATION & CREDENTIALS',
        '--------------------------------------------------------------------------------',
        '• RCC College of Technology (2001 - 2002)',
        '  Electronics Engineering Technologist Diploma (CTAB Accredited)',
        '• RCC College of Technology (2000 - 2001)',
        '  Electronics Engineering Technician Diploma (CTAB Accredited)',
        '• Georgetown District High School (1996 - 2000)',
        '  Ontario Secondary School Diploma (OSSD)'
      ].join('\n')
    },
    'skills.txt': {
      type: 'file',
      content: [
        'TECHNICAL SKILLS & COMPETENCIES',
        '==============================',
        '',
        'Cloud & Platforms:',
        '  - OpenShift, Kubernetes, Docker, Docker Swarm, VMware, RedHat Linux',
        '',
        'CI/CD & GitOps:',
        '  - GitLab CI, ArgoCD, Jenkins, Helm, Kustomize',
        '',
        'Security & Secrets:',
        '  - HashiCorp Vault, Cert-Manager, VaultBot, PKI, Zero-Trust Architecture',
        '',
        'Languages & Scripting:',
        '  - Golang, Python, JavaScript, Bash, SQL, Perl',
        '',
        'Databases & Streaming:',
        '  - MongoDB, PostgreSQL, Kafka, RabbitMQ, Redis, InfluxDB'
      ].join('\n')
    },
    'experience.txt': {
      type: 'file',
      content: [
        'PROFESSIONAL EXPERIENCE',
        '=======================',
        '',
        'Senior DevOps Engineer / DevOps Team Lead | Bell (2019 - Present)',
        '  - Led a team of 6 DevOps engineers, providing technical direction, mentorship, and guidance.',
        '  - Owned architecture of large-scale Network Charging solution, ensuring reliability and scale.',
        '  - Designed and built CI/CD pipelines (GitLab CI & ArgoCD) for multiple development teams.',
        '  - Architected and deployed team databases (MongoDB, PostgreSQL) and streaming systems (Kafka, RabbitMQ).',
        '  - Implemented automated certificate lifecycle management using Cert-Manager and HashiCorp Vault.',
        '  - Developed production services in Golang, Python, and JavaScript.',
        '',
        'Senior Manager – Software Development | Bell (2016 - 2019)',
        '  - Built and led a cross-functional team of 16 Java developers, QA engineers, and DevOps engineers.',
        '  - Established Agile/Scrum best practices and DevOps deployment automation across all environments.',
        '  - Developed Serenity-based automated testing framework for end-to-end quality assurance.',
        '',
        'Senior Manager – Operations | Bell (2011 - 2016)',
        '  - Led 20+ person cross-site engineering and operations team across Montreal and Toronto.',
        '  - Accountable for Bell Wireless Data Charging & Prepaid platforms (~$700M annual revenue).',
        '  - Increased system availability from <99% to 99.99% through continuous improvement initiatives.',
        '  - Led $50M modernization program migrating 3 million subscribers with zero downtime.',
        '',
        'Team Lead | Bell Mobility (2009 - 2011)',
        '  - Managed team of 6 staff across Montreal and Toronto for VAS platforms and major incident response.'
      ].join('\n')
    },
    'contact.txt': {
      type: 'file',
      content: [
        'CONTACT INFORMATION',
        '===================',
        'Name:     Andrew Black',
        'Email:    ablack@spoutin.org',
        'GitHub:   https://github.com/spoutin',
        'LinkedIn: https://www.linkedin.com/in/andrew-black-aa4964160/',
        'Location: Milton, Ontario, Canada'
      ].join('\n')
    },
    'education.txt': {
      type: 'file',
      content: [
        'EDUCATION & CREDENTIALS',
        '=======================',
        '',
        'RCC College of Technology (2001 - 2002)',
        '  Electronics Engineering Technologist Diploma (CTAB Accredited)',
        '',
        'RCC College of Technology (2000 - 2001)',
        '  Electronics Engineering Technician Diploma (CTAB Accredited)',
        '',
        'Georgetown District High School (1996 - 2000)',
        '  Ontario Secondary School Diploma (OSSD)'
      ].join('\n')
    },
    'projects': {
      type: 'dir'
    }
  },

  projects: [
    {
      name: 'LAN-Orangutan',
      description: 'Lightweight network scanner with Tailscale integration & device labeling',
      url: 'https://github.com/spoutin/LAN-Orangutan',
      tags: ['go', 'networking', 'tailscale', 'docker']
    },
    {
      name: 'spoutin-pki',
      description: 'Home network PKI solution for automated certificate management',
      url: 'https://github.com/spoutin/spoutin-pki',
      tags: ['security', 'pki', 'vault', 'tls']
    },
    {
      name: 'unifi-guest-portal',
      description: 'UniFi Guest portal with Slack integration and automated authorization',
      url: 'https://github.com/spoutin/unifi-guest-portal',
      tags: ['python', 'unifi', 'slack-bot', 'automation']
    },
    {
      name: 'deadman-switch',
      description: 'Deadman switch monitoring system with PagerDuty & Slack alerting',
      url: 'https://github.com/spoutin/deadman-switch',
      tags: ['monitoring', 'reliability', 'pagerduty', 'slack']
    },
    {
      name: 'unifi-voucher-bot',
      description: 'UniFi WiFi voucher generator Slackbot for automated guest access',
      url: 'https://github.com/spoutin/unifi-voucher-bot',
      tags: ['slack', 'unifi', 'automation', 'python']
    },
    {
      name: 'fleet-ansible',
      description: 'Ansible playbooks for automated fleet management and provisioning',
      url: 'https://github.com/spoutin/fleet-ansible',
      tags: ['ansible', 'devops', 'automation', 'infrastructure-as-code']
    },
    {
      name: 'register',
      description: 'Subdomain registration and DNS record management for .is-a.dev',
      url: 'https://github.com/spoutin/register',
      tags: ['dns', 'cloudflare', 'automation']
    }
  ],

  experience: [
    {
      role: 'Senior DevOps Engineer / DevOps Team Lead',
      company: 'Bell',
      period: '2019 to present',
      highlights: [
        'Led a team of 6 DevOps engineers, providing technical direction, mentorship, and performance guidance.',
        'Owned the architecture of a large-scale Network Charging solution, ensuring reliability, scalability, and performance.',
        'Designed and built CI/CD pipelines (GitLab CI & ArgoCD) enabling efficient, automated delivery for multiple development teams.',
        'Architected and deployed all team-owned databases (MongoDB, PostgreSQL) and event-streaming systems (Kafka, RabbitMQ).',
        'Ensured end-to-end security across all components; implemented code fixes to mitigate vulnerabilities including cross-site scripting, SQL injection, and XML-based attacks.',
        'Provided Level 3 on-call support for all Network Charging platforms, handling high-severity production issues.',
        'Developed production-grade code in Golang, Python, and JavaScript.',
        'Administered and optimized OpenShift clusters, working with Operators, policies, ingress, logging, and related platform components.',
        'Implemented a solution that fully automated certificate lifecycle management using Cert-Manager and HashiCorp Vault for OpenShift clusters, and VaultBot + Vault for VMs.'
      ]
    },
    {
      role: 'Senior Manager – Software Development',
      company: 'Bell',
      period: '2016 to 2019',
      highlights: [
        'Built and led a cross-functional team of 16 Java developers, QA engineers, Scrum Masters, and DevOps engineers.',
        'Established a high-performing development organization capable of consistently delivering production-quality software.',
        'Introduced and embedded Agile/Scrum best practices, improving team collaboration, velocity, and delivery predictability.',
        'Defined and implemented DevOps practices to ensure developers had the tooling, automation, and infrastructure needed for smooth deployments across all environments.',
        'Designed and implemented end-to-end software delivery processes, including Definition of Done, Definition of Ready, quality gates, and release workflows.',
        'Developed a robust testing framework (Serenity-based) to enforce code quality and ensure reliable automated test coverage.'
      ]
    },
    {
      role: 'Senior Manager – Operations',
      company: 'Bell',
      period: '2011 to 2016',
      highlights: [
        'Led a 20+ person cross-site team distributed across Montreal and Toronto, covering system support, engineering, and software development.',
        'Accountable for the availability and performance of the Bell Wireless Data Charging and Prepaid infrastructure, collectively supporting ~$700M in annual revenue at peak.',
        'Oversaw and coordinated work across multiple external vendors, ensuring timely patch delivery and strict adherence to contractual SLAs.',
        'Drove a multi-year reliability improvement initiative, increasing system availability from <99% to 99.99% by identifying systemic issues and applying Lean, Six Sigma, and Kaizen methodologies.',
        'Managed an annual capital budget exceeding $20M, prioritizing investments to maximize system stability and long-term value.',
        'Provided technical leadership and mentorship to team members, supporting complex troubleshooting, architecture decisions, and software development activities.',
        'Successfully led a $50M modernization program to replace the aging Prepaid system over two years with a 30+ person cross-functional team, achieving seamless migration of 3 million subscribers with zero downtime.'
      ]
    },
    {
      role: 'Team Lead',
      company: 'Bell Mobility',
      period: '2009 to 2011',
      highlights: [
        'Direct report for 6 staff located in both Montreal and Toronto.',
        'Forecast budget and staffing requirements for upcoming projects.',
        'Managed major system outages providing updates to senior management.',
        'SLA management with various vendors.',
        'Utilized team SME knowledge to manage project teams or lead resolution of technical/service issues.',
        'Developed process improvements improving team efficiency and improving customer satisfaction.'
      ]
    }
  ],

  skills: {
    'Cloud & Platforms': ['OpenShift', 'Kubernetes', 'Docker', 'Docker Swarm', 'VMware', 'RedHat Linux'],
    'CI/CD & GitOps': ['GitLab CI', 'ArgoCD', 'Jenkins', 'Helm', 'Kustomize'],
    'Security & Secrets': ['HashiCorp Vault', 'Cert-Manager', 'VaultBot', 'PKI'],
    'Languages & Scripting': ['Golang', 'Python', 'JavaScript', 'Bash', 'SQL', 'Perl'],
    'Databases & Streaming': ['MongoDB', 'PostgreSQL', 'Kafka', 'RabbitMQ', 'Redis', 'InfluxDB']
  },

  education: [
    {
      institution: 'RCC College of Technology',
      period: 'September 2001 to March 2002',
      credential: 'Electronics Engineering Technologist Diploma (CTAB Accredited)'
    },
    {
      institution: 'RCC College of Technology',
      period: 'September 2000 to September 2001',
      credential: 'Electronics Engineering Technician Diploma (CTAB Accredited)'
    },
    {
      institution: 'Georgetown District High School',
      period: 'September 1996 to June 2000',
      credential: 'OSSD'
    }
  ]
};
