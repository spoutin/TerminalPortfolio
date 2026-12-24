export const portfolioData = {
  user: {
    name: 'Andrew Black',
    title: 'Principal Software Architect – FinOps-AI & Cloud Platforms',
    company: 'Bell',
    location: 'Milton, Ontario, Canada',
    email: 'andrew@black.is-a.dev',
    github: 'https://github.com/spoutin',
    linkedin: 'https://www.linkedin.com/in/andrew-black-aa4964160/'
  },

  bio: 'Hands-on Principal Software & Platform Architect with 15+ years designing, modernizing, and operating mission-critical distributed systems in a Tier-1 regulated enterprise environment ($700M+ revenue platforms at 99.99% availability; $5M+ cloud savings delivered in under 6 months). Proven authority across GCP (344+ projects), OpenShift/Kubernetes, Infrastructure-as-Code (Terraform, Terragrunt, Ansible, Helm), event-driven systems (Apache Kafka, RabbitMQ), Internal Developer Platforms, and autonomous AI / FinOps engineering.',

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
        'Role:     Principal Software Architect – FinOps-AI & Cloud Platforms @ Bell',
        'Location: Milton, Ontario, Canada',
        'Email:    andrew@black.is-a.dev',
        'GitHub:   https://github.com/spoutin',
        'LinkedIn: https://www.linkedin.com/in/andrew-black-aa4964160/',
        '',
        '--------------------------------------------------------------------------------',
        'SUMMARY',
        '--------------------------------------------------------------------------------',
        'Hands-on Principal Software & Platform Architect with 15+ years designing,',
        'modernizing, and operating mission-critical distributed systems in a Tier-1',
        'regulated enterprise environment ($700M+ revenue platforms at 99.99%',
        'availability; $5M+ cloud savings delivered in under 6 months). Proven authority',
        'across GCP (344+ projects), OpenShift/Kubernetes, Infrastructure-as-Code',
        '(Terraform, Terragrunt, Ansible, Helm), event-driven systems (Apache Kafka,',
        'RabbitMQ), Internal Developer Platforms, and autonomous AI / FinOps engineering.',
        'Combines deep security-by-design and policy-as-code discipline with executive',
        'architecture governance (ADRs, architecture councils) and hands-on AI-assisted',
        'SDLC leadership.',
        '',
        '--------------------------------------------------------------------------------',
        'CORE COMPETENCIES',
        '--------------------------------------------------------------------------------',
        '• Platform & Cloud:          GCP (344+ projects: Cloud Run, BigQuery, Dataproc,',
        '                             Dataflow, Cloud Composer, Cloud SQL, GCS, KMS),',
        '                             OpenShift / Kubernetes (Operators, Ingress, Logging,',
        '                             Admission Policies), Docker, VMWare',
        '• IaC, GitOps & Orchestr.:   Terraform, Terragrunt, Ansible, Helm, Kustomize,',
        '                             ArgoCD, StackStorm, Apache Airflow 2, GitLab CI,',
        '                             Jenkins, GitHub Actions',
        '• Eventing & Data:           Apache Kafka, RabbitMQ, PostgreSQL, MongoDB,',
        '                             Elasticsearch, Redis, MySQL, InfluxDB',
        '• Security & Governance:     Policy-as-Code, HashiCorp Vault, Cert-Manager,',
        '                             VaultBot, Gitleaks, SonarQube, DevSecOps,',
        '                             ADRs & Architecture Review Boards',
        '• Engineering & AI Tooling:  Go, Python, JavaScript/TypeScript, Bash;',
        '                             Java / Spring Boot Engineering Oversight;',
        '                             Autonomous AI Workflows, AI Coding Assistants',
        '                             (Claude Code, Copilot, OpenCode) & MCP',
        '',
        '--------------------------------------------------------------------------------',
        'PROFESSIONAL EXPERIENCE',
        '--------------------------------------------------------------------------------',
        'Principal Software Architect – FinOps-AI & Cloud Platforms | Bell (April 2026 - Present)',
        '• Stood up Bell\'s FinOps-AI engineering squad from scratch, aligning sprint',
        '  execution and coaching developers to deliver $5M in cloud savings and cost',
        '  avoidance in under six months.',
        '• Architected and built Bell\'s Autonomous GenAI FinOps Platform (finops-ai) from',
        '  zero to production across 344+ GCP projects and 6 cloud engines (BigQuery,',
        '  Dataproc, Dataflow, GCS, Cloud Composer, Cloud SQL)—implementing 30+',
        '  antipattern detectors, accelerating scanner throughput by >420x, and migrating',
        '  to a scale-to-zero Cloud Run Jobs architecture.',
        '• Built and deployed an autonomous AI workflow (@fidFinOpsappAI) that detects',
        '  cloud antipatterns, automatically opens tickets, rightsizes/optimizes',
        '  configurations, and generates Merge Requests (MRs) for rapid deployment—',
        '  uncovering hundreds of optimizations across Hadoop and GCP workloads.',
        '• Re-architected high-spend pipelines (Wireless Core, Unified Communications,',
        '  Bell TV), delivering $651.7K/yr in verified Opex savings across 32 closed',
        '  issues; built the FollowRabbit Airflow BigQuery dynamic pricing plugin',
        '  (extending Bell\'s Cloud Composer 3 Terraform module) and a standardized',
        '  Watermark Tracker for GCP migrations.',
        '• Built Internal Developer Platform & self-service tooling: shipped',
        '  kafka-self-serve, a Go web portal turning GitLab YAMLs into an interactive',
        '  Kafka topology graph with live Elasticsearch metrics and LDAP/AD owner',
        '  lookups; and built bcloud, a Python CLI for the Bell Cloud Portal with',
        '  1-click SSO, fast cross-project IAM sweeps, and automated HashiCorp Vault /',
        '  GitLab CI/CD bindings across 340+ GCP projects.',
        '• Built an executive AI cost-comparison dashboard modeling flat-rate tools vs.',
        '  token-based billing to guide enterprise AI tool scaling, and led a Bell-wide',
        '  FinOps roadshow embedding data-driven Opex governance across engineering teams.',
        '',
        'Senior DevOps Engineer / DevOps Team Lead | Bell (2019 - April 2026)',
        '• Led and mentored a team of 6 DevOps engineers, authoring Architecture Decision',
        '  Records (ADRs) and defending platform designs at architecture review councils.',
        '• Owned the end-to-end target architecture of a large-scale Network Charging',
        '  platform, defining non-functional standards for resiliency, scalability,',
        '  observability, and security.',
        '• Architected and optimized enterprise OpenShift clusters (Operators, ingress,',
        '  logging, and policy-as-code admission/security guardrails) alongside',
        '  Infrastructure-as-Code automation using Terraform, Terragrunt, Ansible',
        '  (including SSH CA), Helm, and Kustomize.',
        '• Designed reusable CI/CD blueprints, GitOps pipelines (GitLab CI, ArgoCD), and',
        '  workflow orchestration (StackStorm packs, Apache Airflow 2 DAGs) with',
        '  DevSecOps gates (Gitleaks, SonarQube, BOM/audit automation); architected',
        '  team-owned Apache Kafka, RabbitMQ, PostgreSQL, and MongoDB platforms and built',
        '  production services in Go, Python, and JavaScript.',
        '• Automated end-to-end certificate and secrets lifecycle management via',
        '  Cert-Manager, HashiCorp Vault, and VaultBot across OpenShift and VMs;',
        '  remediated critical vulnerabilities (XSS, SQL injection, XML attacks) and',
        '  provided Level 3 escalation support.',
        '',
        'Senior Manager – Software Development | Bell (2016 - 2019)',
        '• Built and led a 16-person cross-functional Java engineering organization',
        '  (Java developers, QA engineers, Scrum Masters, and DevOps engineers)',
        '  delivering Java / Spring Boot microservices deployed to OpenShift CaaS.',
        '• Established end-to-end SDLC governance—Definition of Ready, Definition of',
        '  Done, automated quality gates, and release workflows—while embedding',
        '  Agile/Scrum and DevOps practices across teams.',
        '• Architected a Serenity-based automated testing framework, supported Locust',
        '  performance testing, and standardized Docker and CI/CD pipelines (GitLab CI,',
        '  Jenkins) for Gradle/Maven services across all environments.',
        '',
        'Senior Manager – Operations | Bell (2011 - 2016)',
        '• Accountable for availability and performance of Bell Wireless Data Charging',
        '  and Prepaid infrastructure (~$700M peak annual revenue), leading a 20+ person',
        '  cross-site team (Toronto & Montreal).',
        '• Led a $50M, 2-year modernization program with a 30+ person cross-functional',
        '  team, achieving the zero-downtime migration of 3 million subscribers off',
        '  legacy Prepaid infrastructure.',
        '• Increased system availability from <99% to 99.99% via Lean, Six Sigma, and',
        '  Kaizen initiatives while managing a $20M+ annual capital budget, vendor SLAs,',
        '  and technical mentorship.',
        '',
        'Team Lead – VAS Operations | Bell Mobility (2009 - 2011)',
        '• Led a 6-person distributed team (Toronto & Montreal), managed capital budgets',
        '  for a 15-person VAS organization, and directed major incident response,',
        '  executive reporting, vendor SLAs, hiring, and process improvements.',
        '',
        '--------------------------------------------------------------------------------',
        'SELECTED PERSONAL & OPEN-SOURCE PROJECTS',
        '--------------------------------------------------------------------------------',
        '• AI-Assisted & Agentic Engineering Practice: Daily hands-on practitioner of AI',
        '  coding assistants and agentic workflows (Claude Code, GitHub Copilot,',
        '  OpenCode), Model Context Protocol (MCP) integrations, reusable agent skill',
        '  libraries, and AI quota/usage telemetry—enforcing strict review, security, and',
        '  secrets-handling guardrails.',
        '• Software Supply Chain & Security (truenas-zfs-unlocker): Open-source Go',
        '  service on hardened distroless nonroot containers with GitHub Actions CI/CD,',
        '  govulncheck, Trivy CVE scanning, multi-arch builds, SBOM, and SLSA build',
        '  provenance attestations.',
        '• Zero-Trust PKI Automation (spoutin-pki, fleet-ansible): Automated certificate',
        '  lifecycle and OpenSSH CA fleet management integrating OpenBao/Vault, step-ca,',
        '  and Slack-based approval workflows.',
        '',
        '--------------------------------------------------------------------------------',
        'EDUCATION & CREDENTIALS',
        '--------------------------------------------------------------------------------',
        '• RCC College of Technology (September 2001 - March 2002)',
        '  Electronics Engineering Technologist Diploma (CTAB Accredited)',
        '• RCC College of Technology (September 2000 - September 2001)',
        '  Electronics Engineering Technician Diploma (CTAB Accredited)'
      ].join('\n')
    },
    'skills.txt': {
      type: 'file',
      content: [
        'CORE COMPETENCIES & TECHNICAL SKILLS',
        '====================================',
        '',
        'Platform & Cloud:',
        '  - GCP (344+ projects: Cloud Run, BigQuery, Dataproc, Dataflow, Cloud Composer, Cloud SQL, GCS, KMS)',
        '  - OpenShift / Kubernetes (Operators, Ingress, Logging, Admission Policies), Docker, VMWare',
        '',
        'IaC, GitOps & Orchestration:',
        '  - Terraform, Terragrunt, Ansible, Helm, Kustomize, ArgoCD',
        '  - StackStorm, Apache Airflow 2, GitLab CI, Jenkins, GitHub Actions',
        '',
        'Eventing & Data:',
        '  - Apache Kafka, RabbitMQ, PostgreSQL, MongoDB, Elasticsearch, Redis, MySQL, InfluxDB',
        '',
        'Security & Governance:',
        '  - Policy-as-Code, HashiCorp Vault, Cert-Manager, VaultBot, Gitleaks, SonarQube, DevSecOps',
        '  - ADRs & Architecture Review Boards',
        '',
        'Engineering & AI Tooling:',
        '  - Go, Python, JavaScript/TypeScript, Bash, Java / Spring Boot Engineering Oversight',
        '  - Autonomous AI Workflows, AI Coding Assistants (Claude Code, Copilot, OpenCode) & MCP'
      ].join('\n')
    },
    'experience.txt': {
      type: 'file',
      content: [
        'PROFESSIONAL EXPERIENCE',
        '=======================',
        '',
        'Principal Software Architect – FinOps-AI & Cloud Platforms | Bell (April 2026 - Present)',
        '  - Stood up Bell\'s FinOps-AI engineering squad from scratch, delivering $5M in cloud savings and cost avoidance in under six months.',
        '  - Architected and built Bell\'s Autonomous GenAI FinOps Platform (finops-ai) across 344+ GCP projects and 6 cloud engines with 30+ antipattern detectors (>420x throughput) on scale-to-zero Cloud Run Jobs.',
        '  - Built and deployed an autonomous AI workflow (@fidFinOpsappAI) that detects cloud antipatterns, opens tickets, rightsizes configs, and generates Merge Requests across Hadoop and GCP workloads.',
        '  - Re-architected high-spend pipelines (Wireless Core, Unified Communications, Bell TV) for $651.7K/yr verified Opex savings; built the FollowRabbit Airflow BigQuery dynamic pricing plugin and Watermark Tracker.',
        '  - Built IDP & self-service tooling: kafka-self-serve (Go web portal with live Elasticsearch metrics & LDAP/AD lookups) and bcloud (Python CLI for Bell Cloud Portal across 340+ GCP projects).',
        '  - Built an executive AI cost-comparison dashboard and led a Bell-wide FinOps roadshow embedding Opex governance across engineering teams.',
        '',
        'Senior DevOps Engineer / DevOps Team Lead | Bell (2019 - April 2026)',
        '  - Led and mentored a team of 6 DevOps engineers, authoring ADRs and defending platform designs at architecture review councils.',
        '  - Owned end-to-end target architecture of a large-scale Network Charging platform.',
        '  - Architected enterprise OpenShift clusters alongside IaC automation with Terraform, Terragrunt, Ansible (including SSH CA), Helm, and Kustomize.',
        '  - Designed CI/CD blueprints, GitOps pipelines (GitLab CI, ArgoCD), and workflow orchestration (StackStorm, Apache Airflow 2) with DevSecOps gates (Gitleaks, SonarQube).',
        '  - Automated certificate and secrets lifecycle management via Cert-Manager, HashiCorp Vault, and VaultBot across OpenShift and VMs.',
        '',
        'Senior Manager – Software Development | Bell (2016 - 2019)',
        '  - Built and led a 16-person cross-functional Java engineering organization delivering Java / Spring Boot microservices to OpenShift CaaS.',
        '  - Established end-to-end SDLC governance (DoR, DoD, automated quality gates, release workflows) and embedded Agile/Scrum and DevOps practices.',
        '  - Architected a Serenity-based automated testing framework, supported Locust performance testing, and standardized Docker and CI/CD pipelines.',
        '',
        'Senior Manager – Operations | Bell (2011 - 2016)',
        '  - Accountable for Bell Wireless Data Charging and Prepaid infrastructure (~$700M peak annual revenue), leading a 20+ person cross-site team (Toronto & Montreal).',
        '  - Led a $50M, 2-year modernization program migrating 3 million subscribers off legacy Prepaid infrastructure with zero downtime.',
        '  - Increased system availability from <99% to 99.99% via Lean, Six Sigma, and Kaizen initiatives while managing a $20M+ annual capital budget.',
        '',
        'Team Lead – VAS Operations | Bell Mobility (2009 - 2011)',
        '  - Led a 6-person distributed team (Toronto & Montreal), managed capital budgets for a 15-person VAS org, and directed major incident response and vendor SLAs.'
      ].join('\n')
    },
    'contact.txt': {
      type: 'file',
      content: [
        'CONTACT INFORMATION',
        '===================',
        'Name:     Andrew Black',
        'Email:    andrew@black.is-a.dev',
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
        'RCC College of Technology (September 2001 - March 2002)',
        '  Electronics Engineering Technologist Diploma (CTAB Accredited)',
        '',
        'RCC College of Technology (September 2000 - September 2001)',
        '  Electronics Engineering Technician Diploma (CTAB Accredited)'
      ].join('\n')
    },
    'projects': {
      type: 'dir'
    }
  },

  projects: [
    {
      name: 'truenas-zfs-unlocker',
      description: 'Hardened Go service on distroless nonroot containers with govulncheck, Trivy CVE scanning, multi-arch builds, SBOM, and SLSA provenance',
      url: 'https://github.com/spoutin/truenas-zfs-unlocker',
      tags: ['go', 'security', 'supply-chain', 'slsa']
    },
    {
      name: 'LAN-Orangutan',
      description: 'Lightweight network scanner with Tailscale integration & device labeling',
      url: 'https://github.com/spoutin/LAN-Orangutan',
      tags: ['go', 'networking', 'tailscale', 'docker']
    },
    {
      name: 'spoutin-pki',
      description: 'Zero-trust PKI automation integrating OpenBao/Vault, step-ca, and Slack-based approval workflows',
      url: 'https://github.com/spoutin/spoutin-pki',
      tags: ['security', 'pki', 'vault', 'tls']
    },
    {
      name: 'fleet-ansible',
      description: 'Ansible playbooks for automated fleet management and OpenSSH CA provisioning',
      url: 'https://github.com/spoutin/fleet-ansible',
      tags: ['ansible', 'devops', 'ssh-ca', 'infrastructure-as-code']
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
      name: 'register',
      description: 'Subdomain registration and DNS record management for .is-a.dev',
      url: 'https://github.com/spoutin/register',
      tags: ['dns', 'cloudflare', 'automation']
    }
  ],

  experience: [
    {
      role: 'Principal Software Architect – FinOps-AI & Cloud Platforms',
      company: 'Bell',
      period: 'April 2026 to present',
      highlights: [
        'Stood up Bell\'s FinOps-AI engineering squad from scratch, aligning sprint execution and coaching developers to deliver $5M in cloud savings and cost avoidance in under six months.',
        'Architected and built Bell\'s Autonomous GenAI FinOps Platform (finops-ai) from zero to production across 344+ GCP projects and 6 cloud engines (BigQuery, Dataproc, Dataflow, GCS, Cloud Composer, Cloud SQL)—implementing 30+ antipattern detectors, accelerating scanner throughput by >420x, and migrating to a scale-to-zero Cloud Run Jobs architecture.',
        'Built and deployed an autonomous AI workflow (@fidFinOpsappAI) that detects cloud antipatterns, automatically opens tickets, rightsizes/optimizes configurations, and generates Merge Requests (MRs) for rapid deployment—uncovering hundreds of optimizations across Hadoop and GCP workloads.',
        'Re-architected high-spend pipelines (Wireless Core, Unified Communications, Bell TV), delivering $651.7K/yr in verified Opex savings across 32 closed issues; built the FollowRabbit Airflow BigQuery dynamic pricing plugin (extending Bell\'s Cloud Composer 3 Terraform module) and a standardized Watermark Tracker for GCP migrations.',
        'Built Internal Developer Platform & self-service tooling: shipped kafka-self-serve, a Go web portal turning GitLab YAMLs into an interactive Kafka topology graph with live Elasticsearch metrics and LDAP/AD owner lookups; and built bcloud, a Python CLI for the Bell Cloud Portal with 1-click SSO, fast cross-project IAM sweeps, and automated HashiCorp Vault / GitLab CI/CD bindings across 340+ GCP projects.',
        'Built an executive AI cost-comparison dashboard modeling flat-rate tools vs. token-based billing to guide enterprise AI tool scaling, and led a Bell-wide FinOps roadshow embedding data-driven Opex governance across engineering teams.'
      ]
    },
    {
      role: 'Senior DevOps Engineer / DevOps Team Lead',
      company: 'Bell',
      period: '2019 to April 2026',
      highlights: [
        'Led and mentored a team of 6 DevOps engineers, authoring Architecture Decision Records (ADRs) and defending platform designs at architecture review councils.',
        'Owned the end-to-end target architecture of a large-scale Network Charging platform, defining non-functional standards for resiliency, scalability, observability, and security.',
        'Architected and optimized enterprise OpenShift clusters (Operators, ingress, logging, and policy-as-code admission/security guardrails) alongside Infrastructure-as-Code automation using Terraform, Terragrunt, Ansible (including SSH CA), Helm, and Kustomize.',
        'Designed reusable CI/CD blueprints, GitOps pipelines (GitLab CI, ArgoCD), and workflow orchestration (StackStorm packs, Apache Airflow 2 DAGs) with DevSecOps gates (Gitleaks, SonarQube, BOM/audit automation); architected team-owned Apache Kafka, RabbitMQ, PostgreSQL, and MongoDB platforms and built production services in Go, Python, and JavaScript.',
        'Automated end-to-end certificate and secrets lifecycle management via Cert-Manager, HashiCorp Vault, and VaultBot across OpenShift and VMs; remediated critical vulnerabilities (XSS, SQL injection, XML attacks) and provided Level 3 escalation support.'
      ]
    },
    {
      role: 'Senior Manager – Software Development',
      company: 'Bell',
      period: '2016 to 2019',
      highlights: [
        'Built and led a 16-person cross-functional Java engineering organization (Java developers, QA engineers, Scrum Masters, and DevOps engineers) delivering Java / Spring Boot microservices deployed to OpenShift CaaS.',
        'Established end-to-end SDLC governance—Definition of Ready, Definition of Done, automated quality gates, and release workflows—while embedding Agile/Scrum and DevOps practices across teams.',
        'Architected a Serenity-based automated testing framework, supported Locust performance testing, and standardized Docker and CI/CD pipelines (GitLab CI, Jenkins) for Gradle/Maven services across all environments.'
      ]
    },
    {
      role: 'Senior Manager – Operations',
      company: 'Bell',
      period: '2011 to 2016',
      highlights: [
        'Accountable for availability and performance of Bell Wireless Data Charging and Prepaid infrastructure (~$700M peak annual revenue), leading a 20+ person cross-site team (Toronto & Montreal).',
        'Led a $50M, 2-year modernization program with a 30+ person cross-functional team, achieving the zero-downtime migration of 3 million subscribers off legacy Prepaid infrastructure.',
        'Increased system availability from <99% to 99.99% via Lean, Six Sigma, and Kaizen initiatives while managing a $20M+ annual capital budget, vendor SLAs, and technical mentorship.'
      ]
    },
    {
      role: 'Team Lead – VAS Operations',
      company: 'Bell Mobility',
      period: '2009 to 2011',
      highlights: [
        'Led a 6-person distributed team (Toronto & Montreal), managed capital budgets for a 15-person VAS organization, and directed major incident response, executive reporting, vendor SLAs, hiring, and process improvements.'
      ]
    }
  ],

  skills: {
    'Platform & Cloud': ['GCP (Cloud Run, BigQuery, Dataproc, Dataflow, Cloud Composer, Cloud SQL, GCS, KMS)', 'OpenShift', 'Kubernetes', 'Docker', 'VMWare'],
    'IaC, GitOps & Orchestration': ['Terraform', 'Terragrunt', 'Ansible', 'Helm', 'Kustomize', 'ArgoCD', 'StackStorm', 'Apache Airflow 2', 'GitLab CI', 'Jenkins', 'GitHub Actions'],
    'Eventing & Data': ['Apache Kafka', 'RabbitMQ', 'PostgreSQL', 'MongoDB', 'Elasticsearch', 'Redis', 'MySQL', 'InfluxDB'],
    'Security & Governance': ['Policy-as-Code', 'HashiCorp Vault', 'Cert-Manager', 'VaultBot', 'Gitleaks', 'SonarQube', 'DevSecOps', 'ADRs & Architecture Review Boards'],
    'Engineering & AI Tooling': ['Go', 'Python', 'JavaScript/TypeScript', 'Bash', 'Java / Spring Boot', 'Autonomous AI Workflows', 'Claude Code', 'GitHub Copilot', 'OpenCode', 'MCP']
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
    }
  ]
};
