export const LINKEDIN_URL = "https://www.linkedin.com/in/cilso-carvalho/";
export const GITHUB_URL = "https://github.com/cilsocarvalho";
export const EMAIL = "cilsocarvalho@gmail.com";

export const navItems = [
  { label: "Case studies", href: "#projects" },
  { label: "AI engineering", href: "#ai" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  { title: "AI on AWS", icon: "Activity", items: ["Amazon Bedrock", "Amazon Nova", "Tool calling", "Grounding with runbooks and schema context", "Text-to-SQL", "Python"] },
  { title: "AWS compute & containers", icon: "Cloud", items: ["Amazon ECS", "Amazon EKS", "EC2", "Lambda", "Elastic Beanstalk", "Docker", "Kubernetes"] },
  { title: "Networking & hybrid", icon: "Cloud", items: ["VPC design", "Transit Gateway", "Site-to-Site VPN", "BGP", "Client VPN", "Route 53", "CloudFront", "AWS WAF"] },
  { title: "Infrastructure as code & delivery", icon: "Workflow", items: ["Terraform", "CloudFormation", "GitHub Actions", "Jenkins", "Bitbucket Pipelines", "CI/CD"] },
  { title: "Data & databases", icon: "Database", items: ["Aurora", "RDS (Oracle, MySQL)", "DynamoDB", "ElastiCache", "Athena", "Glue", "BigQuery", "Cloud Composer / Airflow"] },
  { title: "Observability & operations", icon: "Activity", items: ["CloudWatch", "Prometheus", "Grafana", "Linux (RHEL, Ubuntu)", "Incident response"] },
  { title: "Security, governance & FinOps", icon: "ShieldCheck", items: ["AWS Organizations", "Control Tower", "IAM", "GuardDuty", "Secrets Manager", "Cost & Usage Report", "Cost allocation"] },
];

export const timeline = [
  {
    "role": "System Specialist (Cloud Infrastructure)",
    "company": "Global IT services company",
    "period": "Sep 2025 – Present",
    "points": [
      "Primary infrastructure administrator for 12+ AWS accounts and 3 GCP data pipeline and data warehouse environments.",
      "Implemented and operate production hybrid connectivity between AWS and on-premises (Site-to-Site and Client VPN, Transit Gateway, BGP).",
      "Designed and implemented a containerized platform on Amazon ECS in a Control Tower multi-account landing zone; designed a microservices platform on Amazon EKS with Argo CD, now deployed to QA.",
      "Built a production conversational analytics assistant and an AI-assisted operations workflow on Amazon Bedrock.",
      "Built multi-account FinOps reporting (Athena, Lambda, CloudFront) and cut BigQuery and Airflow cost by 50%.",
      "Build and maintain AWS infrastructure as code with Terraform and CI/CD pipelines.",
      "Received the company's Merit Employee award in 2026."
    ]
  },
  {
    "role": "Cloud Administrator",
    "company": "Positivo S+ · Epson do Brasil account",
    "period": "Jul 2022 – Sep 2025",
    "points": [
      "Continued cloud administration of the Epson do Brasil account after it moved from Algar Tech.",
      "Maintained AWS workloads (VPC, EC2, RDS, S3, Lambda, CloudWatch, Elastic Beanstalk) with Terraform and CloudFormation.",
      "Operated hybrid infrastructure: RHEL Linux, Oracle 19c, MySQL and Windows Server, with CloudWatch monitoring and logging."
    ]
  },
  {
    "role": "Cloud Administrator",
    "company": "Algar Tech · Epson do Brasil account",
    "period": "Sep 2019 – Jun 2022",
    "points": [
      "Led the migration of critical Epson do Brasil applications from on-premises infrastructure to AWS.",
      "Provisioned and maintained AWS infrastructure with Terraform and CloudFormation."
    ]
  },
  {
    "role": "IT Infrastructure Technician",
    "company": "Randstad Technologies US",
    "period": "Nov 2015 – Sep 2019",
    "points": [
      "Led a team of 10 field technicians; administered Active Directory and Google Workspace access for 500+ employees.",
      "Administered DNS, DHCP and VPN services for distributed teams."
    ]
  },
  {
    "role": "IT Infrastructure Technician",
    "company": "Capgemini",
    "period": "Oct 2013 – Nov 2015",
    "points": [
      "Administered Active Directory, DNS, DHCP and WSUS for an enterprise environment of 1,000+ users."
    ]
  }
];

export const certifications = [
  {
    "name": "AWS Certified Solutions Architect – Associate",
    "issuer": "Amazon Web Services",
    "status": "Valid until 2 Aug 2027",
    "issued": "Issued 2 Aug 2024",
    "url": "https://www.credly.com/badges/9c02a2f3-107b-46a3-8b1e-8bfbcf747ff0",
    "expired": false,
    "tier": "primary"
  },
  {
    "name": "AWS Certified Cloud Practitioner",
    "issuer": "Amazon Web Services",
    "status": "Valid until 2 Aug 2027",
    "issued": "Issued 8 Oct 2022",
    "url": "https://www.credly.com/badges/aa332bb5-b63b-41eb-8557-986e988c490e",
    "expired": false,
    "tier": "secondary"
  },
  {
    "name": "Microsoft Certified: Azure Fundamentals",
    "issuer": "Microsoft",
    "status": "No expiry shown on badge",
    "issued": "Issued 27 May 2023",
    "url": "https://www.credly.com/badges/e7b69824-0334-4faa-96ab-31288aaac450",
    "expired": false,
    "tier": "secondary"
  },
  {
    "name": "HashiCorp Certified: Terraform Associate (002)",
    "issuer": "HashiCorp · Credly issuer: IBM Professional Certification",
    "status": "Expired 21 Apr 2025",
    "issued": "Issued 21 Apr 2023",
    "url": "https://www.credly.com/badges/d3982f18-d102-4586-9489-69cd2c609c60",
    "expired": true,
    "tier": "secondary"
  }
];

export const trainingBadges = [
  {
    "name": "LFEL1004: Authentication & Authorization for Web/API",
    "issuer": "The Linux Foundation",
    "status": "Issued 1 Jan 2026",
    "url": "https://www.credly.com/badges/fe735064-0913-4fd5-9519-3bfe63afaa44"
  },
  {
    "name": "LFD140: GitHub for Open Standards Development",
    "issuer": "The Linux Foundation",
    "status": "Issued 6 Oct 2025",
    "url": "https://www.credly.com/badges/a79023c7-878e-4153-88a9-0d2011c5c06e"
  },
  {
    "name": "LFEL1009: Getting Started with OpenTofu",
    "issuer": "The Linux Foundation",
    "status": "Issued 8 Jul 2025",
    "url": "https://www.credly.com/badges/cec0ec6b-2072-4a24-840b-88f0d279d37d"
  },
  {
    "name": "LFS167: Introduction to Jenkins",
    "issuer": "The Linux Foundation",
    "status": "Issued 8 Nov 2024",
    "url": "https://www.credly.com/badges/aa104ab5-410d-4440-b787-c1deb9810531"
  },
  {
    "name": "AWS Educate Getting Started with Security",
    "issuer": "Amazon Web Services",
    "status": "Issued 12 Jun 2024",
    "url": "https://www.credly.com/badges/a0d02742-b464-4f07-8607-f6020be5284e"
  },
  {
    "name": "AWS Knowledge: Cloud Essentials",
    "issuer": "Amazon Web Services",
    "status": "Issued 15 Feb 2024",
    "url": "https://www.credly.com/badges/aab91a00-3294-452d-b997-09558db00d6d"
  },
  {
    "name": "AWS Educate Getting Started with Storage",
    "issuer": "Amazon Web Services",
    "status": "Issued 14 Dec 2022",
    "url": "https://www.credly.com/badges/c903f7d9-2dfa-4b58-8801-64a54ab80464"
  },
  {
    "name": "AWS Educate Getting Started with Compute",
    "issuer": "Amazon Web Services",
    "status": "Issued 12 Dec 2022",
    "url": "https://www.credly.com/badges/cc9586dc-67fa-402d-a53f-409150deca96"
  },
  {
    "name": "AWS Educate Getting Started with Networking",
    "issuer": "Amazon Web Services",
    "status": "Issued 11 Dec 2022",
    "url": "https://www.credly.com/badges/1738b56c-1a0f-4cc8-ab01-9fe23b171f22"
  }
];

export const education = [
  { name: "MBA in Cloud Engineering & Architecture", school: "FIAP", year: "2026" },
  { name: "Degree in Information Technology Management", school: "FAC São Roque", year: "2015" },
];

export const aiProjects = [
  {
    name: "Self-hosted LLM platform on EKS",
    summary: "vLLM on GPU nodes that Karpenter scales to zero, a RAG service on top, and an evaluation pipeline that compares it with Amazon Bedrock.",
    tags: ["EKS", "Karpenter", "vLLM", "RAG", "Evaluation"],
  },
  {
    name: "Document assistant with RAG",
    summary: "Question answering over a company's own documents, with my own retrieval pipeline instead of a managed knowledge base.",
    tags: ["Python", "RAG", "Terraform", "Next.js"],
  },
];

export const nextCertifications = [
  "AWS Certified AI Practitioner",
  "Google Cloud Generative AI Leader",
  "Certified Kubernetes Administrator (CKA)",
];
