import { Career, RoadmapNode } from '../types/careerPaths';

export const CAREER_ROADMAPS: Career[] = [
  // 1. AI / Machine Learning Engineer
  {
    id: 'ai-ml-engineer',
    title: 'AI / Machine Learning Engineer',
    description: 'Design, build, and deploy predictive models, neural networks, and scalable machine learning pipelines.',
    icon: 'Cpu',
    category: 'AI & Data',
    roadmap: {
      id: 'root-ai-ml',
      label: 'AI / Machine Learning Engineer',
      type: 'root',
      description: 'Foundations to full MLOps and production deep learning systems.',
      children: [
        {
          id: 'stage-ai-ml-1',
          label: 'Programming and Mathematics',
          type: 'stage',
          stageNumber: 1,
          description: 'Master core computation, algorithmic thinking, and fundamental mathematics.',
          children: [
            { id: 'topic-ai-ml-1-1', label: 'Python fundamentals', type: 'topic' },
            { id: 'topic-ai-ml-1-2', label: 'Data structures and algorithms', type: 'topic' },
            { id: 'topic-ai-ml-1-3', label: 'Linear algebra', type: 'topic' },
            { id: 'topic-ai-ml-1-4', label: 'Calculus fundamentals', type: 'topic' },
            { id: 'topic-ai-ml-1-5', label: 'Probability and statistics', type: 'topic' }
          ]
        },
        {
          id: 'stage-ai-ml-2',
          label: 'Data Handling',
          type: 'stage',
          stageNumber: 2,
          description: 'Clean, manipulate, and explore structured and unstructured data sets.',
          children: [
            { id: 'topic-ai-ml-2-1', label: 'NumPy', type: 'topic' },
            { id: 'topic-ai-ml-2-2', label: 'pandas', type: 'topic' },
            { id: 'topic-ai-ml-2-3', label: 'Data cleaning', type: 'topic' },
            { id: 'topic-ai-ml-2-4', label: 'Exploratory data analysis', type: 'topic' },
            { id: 'topic-ai-ml-2-5', label: 'SQL fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-ai-ml-3',
          label: 'Machine Learning',
          type: 'stage',
          stageNumber: 3,
          description: 'Build predictive classical algorithms and evaluate statistical performance.',
          children: [
            { id: 'topic-ai-ml-3-1', label: 'Supervised learning', type: 'topic' },
            { id: 'topic-ai-ml-3-2', label: 'Unsupervised learning', type: 'topic' },
            { id: 'topic-ai-ml-3-3', label: 'Regression and classification', type: 'topic' },
            { id: 'topic-ai-ml-3-4', label: 'Feature engineering', type: 'topic' },
            { id: 'topic-ai-ml-3-5', label: 'Model evaluation', type: 'topic' },
            { id: 'topic-ai-ml-3-6', label: 'Scikit-learn', type: 'topic' }
          ]
        },
        {
          id: 'stage-ai-ml-4',
          label: 'Deep Learning',
          type: 'stage',
          stageNumber: 4,
          description: 'Construct modern neural network architectures and transformer models.',
          children: [
            { id: 'topic-ai-ml-4-1', label: 'Neural networks', type: 'topic' },
            { id: 'topic-ai-ml-4-2', label: 'Backpropagation', type: 'topic' },
            { id: 'topic-ai-ml-4-3', label: 'PyTorch or TensorFlow', type: 'topic' },
            { id: 'topic-ai-ml-4-4', label: 'CNN fundamentals', type: 'topic' },
            { id: 'topic-ai-ml-4-5', label: 'Transformers fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-ai-ml-5',
          label: 'Projects and Evaluation',
          type: 'stage',
          stageNumber: 5,
          description: 'Deliver reproducible machine learning experiments and end-to-end models.',
          children: [
            { id: 'topic-ai-ml-5-1', label: 'Data preparation pipelines', type: 'topic' },
            { id: 'topic-ai-ml-5-2', label: 'Model comparison', type: 'topic' },
            { id: 'topic-ai-ml-5-3', label: 'Error analysis', type: 'topic' },
            { id: 'topic-ai-ml-5-4', label: 'End-to-end ML project', type: 'topic' },
            { id: 'topic-ai-ml-5-5', label: 'Reproducible experiments', type: 'topic' }
          ]
        },
        {
          id: 'stage-ai-ml-6',
          label: 'Deployment and MLOps',
          type: 'stage',
          stageNumber: 6,
          description: 'Serve models through production APIs, containerize, and monitor drift.',
          children: [
            { id: 'topic-ai-ml-6-1', label: 'Model-serving APIs', type: 'topic' },
            { id: 'topic-ai-ml-6-2', label: 'FastAPI fundamentals', type: 'topic' },
            { id: 'topic-ai-ml-6-3', label: 'Docker', type: 'topic' },
            { id: 'topic-ai-ml-6-4', label: 'Model versioning', type: 'topic' },
            { id: 'topic-ai-ml-6-5', label: 'Monitoring and drift', type: 'topic' },
            { id: 'topic-ai-ml-6-6', label: 'Cloud deployment', type: 'topic' },
            { id: 'spec-ai-ml-cv', label: 'Computer vision', type: 'specialization', description: 'Object detection, segmentation, and vision foundation models.' },
            { id: 'spec-ai-ml-nlp', label: 'NLP and LLMs', type: 'specialization', description: 'Fine-tuning large language models, prompt engineering, and tokenizers.' },
            { id: 'spec-ai-ml-recsys', label: 'Recommendation systems', type: 'specialization', description: 'Collaborative filtering, ranking models, and vector search.' },
            { id: 'spec-ai-ml-rl', label: 'Reinforcement learning', type: 'specialization', description: 'Policy gradients, Q-learning, and reward modeling.' }
          ]
        }
      ]
    }
  },

  // 2. Full-Stack Developer
  {
    id: 'full-stack-developer',
    title: 'Full-Stack Developer',
    description: 'Engineer responsive frontend interfaces, reliable backend APIs, and complete database integrations.',
    icon: 'Layers',
    category: 'Development',
    roadmap: {
      id: 'root-full-stack',
      label: 'Full-Stack Developer',
      type: 'root',
      description: 'Web fundamentals to full cloud-native application architecture.',
      children: [
        {
          id: 'stage-fs-1',
          label: 'Web Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Master core browser technologies, styling, and networking protocols.',
          children: [
            { id: 'topic-fs-1-1', label: 'HTML', type: 'topic' },
            { id: 'topic-fs-1-2', label: 'CSS', type: 'topic' },
            { id: 'topic-fs-1-3', label: 'JavaScript', type: 'topic' },
            { id: 'topic-fs-1-4', label: 'Responsive design', type: 'topic' },
            { id: 'topic-fs-1-5', label: 'HTTP and browser fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-fs-2',
          label: 'Frontend Development',
          type: 'stage',
          stageNumber: 2,
          description: 'Build scalable, type-safe client applications with React and TypeScript.',
          children: [
            { id: 'topic-fs-2-1', label: 'TypeScript', type: 'topic' },
            { id: 'topic-fs-2-2', label: 'React', type: 'topic' },
            { id: 'topic-fs-2-3', label: 'Components and hooks', type: 'topic' },
            { id: 'topic-fs-2-4', label: 'Routing', type: 'topic' },
            { id: 'topic-fs-2-5', label: 'State management', type: 'topic' },
            { id: 'topic-fs-2-6', label: 'Form handling', type: 'topic' }
          ]
        },
        {
          id: 'stage-fs-3',
          label: 'Backend Development',
          type: 'stage',
          stageNumber: 3,
          description: 'Develop secure, performant RESTful APIs and authentication flows.',
          children: [
            { id: 'topic-fs-3-1', label: 'Node.js', type: 'topic' },
            { id: 'topic-fs-3-2', label: 'REST APIs', type: 'topic' },
            { id: 'topic-fs-3-3', label: 'Authentication fundamentals', type: 'topic' },
            { id: 'topic-fs-3-4', label: 'Input validation', type: 'topic' },
            { id: 'topic-fs-3-5', label: 'Error handling', type: 'topic' },
            { id: 'topic-fs-3-6', label: 'API security', type: 'topic' }
          ]
        },
        {
          id: 'stage-fs-4',
          label: 'Databases',
          type: 'stage',
          stageNumber: 4,
          description: 'Model data schemas, optimize relational queries, and handle transactions.',
          children: [
            { id: 'topic-fs-4-1', label: 'SQL', type: 'topic' },
            { id: 'topic-fs-4-2', label: 'Relational data modeling', type: 'topic' },
            { id: 'topic-fs-4-3', label: 'PostgreSQL', type: 'topic' },
            { id: 'topic-fs-4-4', label: 'Indexes and query basics', type: 'topic' },
            { id: 'topic-fs-4-5', label: 'Transactions', type: 'topic' },
            { id: 'topic-fs-4-6', label: 'Optional NoSQL fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-fs-5',
          label: 'Testing and Engineering',
          type: 'stage',
          stageNumber: 5,
          description: 'Maintain robust code quality with automated unit and integration tests.',
          children: [
            { id: 'topic-fs-5-1', label: 'Git and GitHub', type: 'topic' },
            { id: 'topic-fs-5-2', label: 'Unit testing', type: 'topic' },
            { id: 'topic-fs-5-3', label: 'Integration testing', type: 'topic' },
            { id: 'topic-fs-5-4', label: 'Debugging', type: 'topic' },
            { id: 'topic-fs-5-5', label: 'Code organization', type: 'topic' }
          ]
        },
        {
          id: 'stage-fs-6',
          label: 'Deployment',
          type: 'stage',
          stageNumber: 6,
          description: 'Ship applications through automated CI/CD pipelines to cloud infrastructure.',
          children: [
            { id: 'topic-fs-6-1', label: 'Environment variables', type: 'topic' },
            { id: 'topic-fs-6-2', label: 'Build pipelines', type: 'topic' },
            { id: 'topic-fs-6-3', label: 'Hosting and domains', type: 'topic' },
            { id: 'topic-fs-6-4', label: 'HTTPS', type: 'topic' },
            { id: 'topic-fs-6-5', label: 'Logging and monitoring', type: 'topic' },
            { id: 'spec-fs-nextjs', label: 'Next.js', type: 'specialization', description: 'Server-side rendering, streaming, and full-stack React frameworks.' },
            { id: 'spec-fs-graphql', label: 'GraphQL', type: 'specialization', description: 'Declarative queries, mutations, subscriptions, and federation.' },
            { id: 'spec-fs-mobile', label: 'Mobile development', type: 'specialization', description: 'Cross-platform mobile applications using React Native.' },
            { id: 'spec-fs-cloudnative', label: 'Cloud-native architecture', type: 'specialization', description: 'Serverless functions, edge compute, and microservices.' }
          ]
        }
      ]
    }
  },

  // 3. Cybersecurity Engineer
  {
    id: 'cybersecurity-engineer',
    title: 'Cybersecurity Engineer',
    description: 'Safeguard systems, analyze security logs, detect threats, and establish enterprise defense postures.',
    icon: 'Shield',
    category: 'Security & Systems',
    roadmap: {
      id: 'root-cybersecurity',
      label: 'Cybersecurity Engineer',
      type: 'root',
      description: 'From network foundations to active threat defense and cloud security.',
      children: [
        {
          id: 'stage-sec-1',
          label: 'IT Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Hardware, operating systems, and core computer networking architecture.',
          children: [
            { id: 'topic-sec-1-1', label: 'Computer hardware and operating systems', type: 'topic' },
            { id: 'topic-sec-1-2', label: 'Linux fundamentals', type: 'topic' },
            { id: 'topic-sec-1-3', label: 'Windows fundamentals', type: 'topic' },
            { id: 'topic-sec-1-4', label: 'Networking', type: 'topic' },
            { id: 'topic-sec-1-5', label: 'TCP/IP and DNS', type: 'topic' }
          ]
        },
        {
          id: 'stage-sec-2',
          label: 'Security Fundamentals',
          type: 'stage',
          stageNumber: 2,
          description: 'Core concepts of information security, cryptography, and threat models.',
          children: [
            { id: 'topic-sec-2-1', label: 'Confidentiality, integrity, availability', type: 'topic' },
            { id: 'topic-sec-2-2', label: 'Authentication and authorization', type: 'topic' },
            { id: 'topic-sec-2-3', label: 'Cryptography basics', type: 'topic' },
            { id: 'topic-sec-2-4', label: 'Threat modeling', type: 'topic' },
            { id: 'topic-sec-2-5', label: 'Common vulnerabilities', type: 'topic' }
          ]
        },
        {
          id: 'stage-sec-3',
          label: 'Security Tools and Analysis',
          type: 'stage',
          stageNumber: 3,
          description: 'Event correlation, traffic inspection, and security telemetry.',
          children: [
            { id: 'topic-sec-3-1', label: 'Logs and event analysis', type: 'topic' },
            { id: 'topic-sec-3-2', label: 'Network traffic analysis', type: 'topic' },
            { id: 'topic-sec-3-3', label: 'Vulnerability assessment', type: 'topic' },
            { id: 'topic-sec-3-4', label: 'SIEM fundamentals', type: 'topic' },
            { id: 'topic-sec-3-5', label: 'Incident response fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-sec-4',
          label: 'Practical Security',
          type: 'stage',
          stageNumber: 4,
          description: 'System hardening, lab experimentation, and attack vector mitigation.',
          children: [
            { id: 'topic-sec-4-1', label: 'Secure configuration', type: 'topic' },
            { id: 'topic-sec-4-2', label: 'Access control', type: 'topic' },
            { id: 'topic-sec-4-3', label: 'Web application security', type: 'topic' },
            { id: 'topic-sec-4-4', label: 'Security testing in authorized labs', type: 'topic' },
            { id: 'topic-sec-4-5', label: 'Threat detection', type: 'topic' }
          ]
        },
        {
          id: 'stage-sec-5',
          label: 'Projects and Operations',
          type: 'stage',
          stageNumber: 5,
          description: 'Hands-on operational security scenarios and defensive playbooks.',
          children: [
            { id: 'topic-sec-5-1', label: 'Build a home security lab', type: 'topic' },
            { id: 'topic-sec-5-2', label: 'Analyze sample security logs', type: 'topic' },
            { id: 'topic-sec-5-3', label: 'Document a threat model', type: 'topic' },
            { id: 'topic-sec-5-4', label: 'Create an incident response playbook', type: 'topic' }
          ]
        },
        {
          id: 'stage-sec-6',
          label: 'Specialization',
          type: 'stage',
          stageNumber: 6,
          description: 'Advanced domains across cloud defense, app sec, and IAM.',
          children: [
            { id: 'topic-sec-6-1', label: 'Cloud security', type: 'topic' },
            { id: 'topic-sec-6-2', label: 'Application security', type: 'topic' },
            { id: 'topic-sec-6-3', label: 'Security operations', type: 'topic' },
            { id: 'topic-sec-6-4', label: 'Identity and access management', type: 'topic' },
            { id: 'spec-sec-certs', label: 'Relevant certifications based on target role and employer requirements', type: 'specialization', description: 'Industry standards like CompTIA Security+, CISSP, or AWS Certified Security.' }
          ]
        }
      ]
    }
  },

  // 4. Data Scientist
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    description: 'Transform complex datasets into statistical models, predictive algorithms, and actionable business insights.',
    icon: 'TrendingUp',
    category: 'AI & Data',
    roadmap: {
      id: 'root-data-scientist',
      label: 'Data Scientist',
      type: 'root',
      description: 'Mathematics and statistical data exploration to production modeling.',
      children: [
        {
          id: 'stage-ds-1',
          label: 'Programming and Mathematics',
          type: 'stage',
          stageNumber: 1,
          description: 'Foundations of mathematical modeling, algorithmic thinking, and querying.',
          children: [
            { id: 'topic-ds-1-1', label: 'Python or R', type: 'topic' },
            { id: 'topic-ds-1-2', label: 'Statistics and probability', type: 'topic' },
            { id: 'topic-ds-1-3', label: 'Linear algebra fundamentals', type: 'topic' },
            { id: 'topic-ds-1-4', label: 'SQL', type: 'topic' },
            { id: 'topic-ds-1-5', label: 'Data structures basics', type: 'topic' }
          ]
        },
        {
          id: 'stage-ds-2',
          label: 'Data Preparation',
          type: 'stage',
          stageNumber: 2,
          description: 'Cleanse raw data, impute missing values, and construct exploratory pipelines.',
          children: [
            { id: 'topic-ds-2-1', label: 'pandas', type: 'topic' },
            { id: 'topic-ds-2-2', label: 'Data cleaning', type: 'topic' },
            { id: 'topic-ds-2-3', label: 'Missing-value handling', type: 'topic' },
            { id: 'topic-ds-2-4', label: 'Data transformation', type: 'topic' },
            { id: 'topic-ds-2-5', label: 'Exploratory data analysis', type: 'topic' }
          ]
        },
        {
          id: 'stage-ds-3',
          label: 'Visualization and Analysis',
          type: 'stage',
          stageNumber: 3,
          description: 'Formulate hypotheses, run A/B experiments, and present findings visually.',
          children: [
            { id: 'topic-ds-3-1', label: 'Matplotlib or equivalent', type: 'topic' },
            { id: 'topic-ds-3-2', label: 'Statistical hypothesis testing', type: 'topic' },
            { id: 'topic-ds-3-3', label: 'Experiment interpretation', type: 'topic' },
            { id: 'topic-ds-3-4', label: 'Power BI or Tableau', type: 'topic' },
            { id: 'topic-ds-3-5', label: 'Communicating findings', type: 'topic' }
          ]
        },
        {
          id: 'stage-ds-4',
          label: 'Machine Learning',
          type: 'stage',
          stageNumber: 4,
          description: 'Fit statistical algorithms and validate predictive capabilities.',
          children: [
            { id: 'topic-ds-4-1', label: 'Regression', type: 'topic' },
            { id: 'topic-ds-4-2', label: 'Classification', type: 'topic' },
            { id: 'topic-ds-4-3', label: 'Clustering', type: 'topic' },
            { id: 'topic-ds-4-4', label: 'Feature engineering', type: 'topic' },
            { id: 'topic-ds-4-5', label: 'Cross-validation', type: 'topic' },
            { id: 'topic-ds-4-6', label: 'Model evaluation', type: 'topic' }
          ]
        },
        {
          id: 'stage-ds-5',
          label: 'Applied Projects',
          type: 'stage',
          stageNumber: 5,
          description: 'Synthesize business objectives into complete analytical solutions.',
          children: [
            { id: 'topic-ds-5-1', label: 'Business problem definition', type: 'topic' },
            { id: 'topic-ds-5-2', label: 'Dataset selection', type: 'topic' },
            { id: 'topic-ds-5-3', label: 'Analysis and modeling', type: 'topic' },
            { id: 'topic-ds-5-4', label: 'Results interpretation', type: 'topic' },
            { id: 'topic-ds-5-5', label: 'Reproducible reports', type: 'topic' }
          ]
        },
        {
          id: 'stage-ds-6',
          label: 'Production Awareness',
          type: 'stage',
          stageNumber: 6,
          description: 'Understand runtime constraints, inference APIs, and data tracking.',
          children: [
            { id: 'topic-ds-6-1', label: 'Model-serving fundamentals', type: 'topic' },
            { id: 'topic-ds-6-2', label: 'Data pipeline basics', type: 'topic' },
            { id: 'topic-ds-6-3', label: 'Experiment tracking', type: 'topic' },
            { id: 'topic-ds-6-4', label: 'Monitoring and maintenance', type: 'topic' },
            { id: 'spec-ds-causal', label: 'Causal inference', type: 'specialization', description: 'Observational studies, difference-in-differences, and synthetic controls.' },
            { id: 'spec-ds-timeseries', label: 'Time-series analysis', type: 'specialization', description: 'ARIMA, Prophet, seasonal decomposition, and forecasting.' },
            { id: 'spec-ds-nlp', label: 'NLP', type: 'specialization', description: 'Sentiment classification, topic modeling, and embeddings.' },
            { id: 'spec-ds-deeplearning', label: 'Deep learning', type: 'specialization', description: 'Deep neural networks for unstructured tabular and image data.' }
          ]
        }
      ]
    }
  },

  // 5. Cloud Engineer
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    description: 'Architect, provision, and maintain resilient multi-region cloud infrastructure and automated environments.',
    icon: 'Cloud',
    category: 'Cloud & DevOps',
    roadmap: {
      id: 'root-cloud',
      label: 'Cloud Engineer',
      type: 'root',
      description: 'Core systems foundations to enterprise Infrastructure as Code and cloud reliability.',
      children: [
        {
          id: 'stage-cld-1',
          label: 'Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Command line mastery, operating systems, and network communication.',
          children: [
            { id: 'topic-cld-1-1', label: 'Linux', type: 'topic' },
            { id: 'topic-cld-1-2', label: 'Networking', type: 'topic' },
            { id: 'topic-cld-1-3', label: 'DNS and HTTP', type: 'topic' },
            { id: 'topic-cld-1-4', label: 'Command-line skills', type: 'topic' },
            { id: 'topic-cld-1-5', label: 'Python or Bash scripting', type: 'topic' }
          ]
        },
        {
          id: 'stage-cld-2',
          label: 'Cloud Fundamentals',
          type: 'stage',
          stageNumber: 2,
          description: 'Hyperscaler primitives including compute, object storage, and VPCs.',
          children: [
            { id: 'topic-cld-2-1', label: 'AWS, Azure, or Google Cloud', type: 'topic' },
            { id: 'topic-cld-2-2', label: 'Compute services', type: 'topic' },
            { id: 'topic-cld-2-3', label: 'Storage services', type: 'topic' },
            { id: 'topic-cld-2-4', label: 'Virtual networks', type: 'topic' },
            { id: 'topic-cld-2-5', label: 'Identity and access management', type: 'topic' }
          ]
        },
        {
          id: 'stage-cld-3',
          label: 'Infrastructure',
          type: 'stage',
          stageNumber: 3,
          description: 'Virtualization, container runtimes, traffic distribution, and firewalls.',
          children: [
            { id: 'topic-cld-3-1', label: 'Virtual machines', type: 'topic' },
            { id: 'topic-cld-3-2', label: 'Containers', type: 'topic' },
            { id: 'topic-cld-3-3', label: 'Load balancing', type: 'topic' },
            { id: 'topic-cld-3-4', label: 'Networking and firewalls', type: 'topic' },
            { id: 'topic-cld-3-5', label: 'Infrastructure monitoring', type: 'topic' }
          ]
        },
        {
          id: 'stage-cld-4',
          label: 'Infrastructure as Code',
          type: 'stage',
          stageNumber: 4,
          description: 'Declarative resource provisioning, reusable modules, and state control.',
          children: [
            { id: 'topic-cld-4-1', label: 'Terraform fundamentals', type: 'topic' },
            { id: 'topic-cld-4-2', label: 'Configuration management', type: 'topic' },
            { id: 'topic-cld-4-3', label: 'Reusable infrastructure modules', type: 'topic' },
            { id: 'topic-cld-4-4', label: 'Environment separation', type: 'topic' }
          ]
        },
        {
          id: 'stage-cld-5',
          label: 'Reliability and Security',
          type: 'stage',
          stageNumber: 5,
          description: 'Disaster recovery, least privilege, cryptographic secrets, and cost optimization.',
          children: [
            { id: 'topic-cld-5-1', label: 'Least-privilege access', type: 'topic' },
            { id: 'topic-cld-5-2', label: 'Secrets management', type: 'topic' },
            { id: 'topic-cld-5-3', label: 'Backups and recovery', type: 'topic' },
            { id: 'topic-cld-5-4', label: 'Logging and alerting', type: 'topic' },
            { id: 'topic-cld-5-5', label: 'Cost awareness', type: 'topic' }
          ]
        },
        {
          id: 'stage-cld-6',
          label: 'Deployment',
          type: 'stage',
          stageNumber: 6,
          description: 'Automated delivery pipelines, continuous health verification, and runbooks.',
          children: [
            { id: 'topic-cld-6-1', label: 'CI/CD fundamentals', type: 'topic' },
            { id: 'topic-cld-6-2', label: 'Infrastructure deployment pipelines', type: 'topic' },
            { id: 'topic-cld-6-3', label: 'Health checks', type: 'topic' },
            { id: 'topic-cld-6-4', label: 'Operational documentation', type: 'topic' },
            { id: 'spec-cld-arch', label: 'Cloud architecture', type: 'specialization', description: 'High availability, multi-region failover, and disaster recovery design.' },
            { id: 'spec-cld-serverless', label: 'Serverless', type: 'specialization', description: 'Event-driven architectures using AWS Lambda or Google Cloud Run.' },
            { id: 'spec-cld-k8s', label: 'Kubernetes', type: 'specialization', description: 'Production container orchestration, ingress, and cluster management.' },
            { id: 'spec-cld-sec', label: 'Cloud security', type: 'specialization', description: 'Cloud posture management, compliance audits, and security boundaries.' }
          ]
        }
      ]
    }
  },

  // 6. DevOps Engineer
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    description: 'Bridge software delivery and operations through automated CI/CD, containerization, and observability.',
    icon: 'Terminal',
    category: 'Cloud & DevOps',
    roadmap: {
      id: 'root-devops',
      label: 'DevOps Engineer',
      type: 'root',
      description: 'System fundamentals to Kubernetes orchestration and site operations.',
      children: [
        {
          id: 'stage-do-1',
          label: 'Systems Fundamentals',
          type: 'stage',
          stageNumber: 1,
          description: 'Core Linux administration, process control, and scripting automation.',
          children: [
            { id: 'topic-do-1-1', label: 'Linux and command line', type: 'topic' },
            { id: 'topic-do-1-2', label: 'Networking', type: 'topic' },
            { id: 'topic-do-1-3', label: 'Bash or Python', type: 'topic' },
            { id: 'topic-do-1-4', label: 'Git', type: 'topic' },
            { id: 'topic-do-1-5', label: 'Processes and permissions', type: 'topic' }
          ]
        },
        {
          id: 'stage-do-2',
          label: 'Build and Integration',
          type: 'stage',
          stageNumber: 2,
          description: 'Automate code packaging, linting, and continuous integration workflows.',
          children: [
            { id: 'topic-do-2-1', label: 'Package management', type: 'topic' },
            { id: 'topic-do-2-2', label: 'Build automation', type: 'topic' },
            { id: 'topic-do-2-3', label: 'CI pipelines', type: 'topic' },
            { id: 'topic-do-2-4', label: 'GitHub Actions or Jenkins', type: 'topic' },
            { id: 'topic-do-2-5', label: 'Automated tests', type: 'topic' }
          ]
        },
        {
          id: 'stage-do-3',
          label: 'Containers',
          type: 'stage',
          stageNumber: 3,
          description: 'Package applications into reproducible, isolated container images.',
          children: [
            { id: 'topic-do-3-1', label: 'Docker images', type: 'topic' },
            { id: 'topic-do-3-2', label: 'Containers and networking', type: 'topic' },
            { id: 'topic-do-3-3', label: 'Docker Compose', type: 'topic' },
            { id: 'topic-do-3-4', label: 'Image registries', type: 'topic' },
            { id: 'topic-do-3-5', label: 'Container security', type: 'topic' }
          ]
        },
        {
          id: 'stage-do-4',
          label: 'Delivery and Infrastructure',
          type: 'stage',
          stageNumber: 4,
          description: 'Automate release strategies, environment variables, and Terraform.',
          children: [
            { id: 'topic-do-4-1', label: 'CD pipelines', type: 'topic' },
            { id: 'topic-do-4-2', label: 'Environment configuration', type: 'topic' },
            { id: 'topic-do-4-3', label: 'Terraform', type: 'topic' },
            { id: 'topic-do-4-4', label: 'Secrets management', type: 'topic' },
            { id: 'topic-do-4-5', label: 'Deployment strategies', type: 'topic' }
          ]
        },
        {
          id: 'stage-do-5',
          label: 'Orchestration and Observability',
          type: 'stage',
          stageNumber: 5,
          description: 'Manage container clusters and observe real-time health telemetry.',
          children: [
            { id: 'topic-do-5-1', label: 'Kubernetes fundamentals', type: 'topic' },
            { id: 'topic-do-5-2', label: 'Logs and metrics', type: 'topic' },
            { id: 'topic-do-5-3', label: 'Prometheus and Grafana', type: 'topic' },
            { id: 'topic-do-5-4', label: 'Alerts', type: 'topic' },
            { id: 'topic-do-5-5', label: 'Service health checks', type: 'topic' }
          ]
        },
        {
          id: 'stage-do-6',
          label: 'Production Operations',
          type: 'stage',
          stageNumber: 6,
          description: 'Incident triage, zero-downtime rollbacks, and capacity optimization.',
          children: [
            { id: 'topic-do-6-1', label: 'Rollbacks', type: 'topic' },
            { id: 'topic-do-6-2', label: 'Incident response', type: 'topic' },
            { id: 'topic-do-6-3', label: 'Reliability practices', type: 'topic' },
            { id: 'topic-do-6-4', label: 'Cost optimization', type: 'topic' },
            { id: 'spec-do-platform', label: 'Platform engineering', type: 'specialization', description: 'Internal developer portals, golden paths, and self-service infra.' },
            { id: 'spec-do-gitops', label: 'GitOps', type: 'specialization', description: 'ArgoCD, Flux, and declarative Git-driven deployment automation.' },
            { id: 'spec-do-sre', label: 'SRE', type: 'specialization', description: 'Error budgets, SLIs/SLOs, and fault-injection chaos engineering.' },
            { id: 'spec-do-cloudsec', label: 'Cloud security', type: 'specialization', description: 'Supply chain security, SBOMs, and vulnerability scanning.' }
          ]
        }
      ]
    }
  },

  // 7. Mobile App Developer
  {
    id: 'mobile-app-developer',
    title: 'Mobile App Developer',
    description: 'Create native and cross-platform mobile experiences for iOS and Android with intuitive device integration.',
    icon: 'Smartphone',
    category: 'Development',
    roadmap: {
      id: 'root-mobile',
      label: 'Mobile App Developer',
      type: 'root',
      description: 'Foundations through platform specialization to app store release.',
      children: [
        {
          id: 'stage-mob-1',
          label: 'Programming Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Fundamental programming principles, data structures, and mobile UX concepts.',
          children: [
            { id: 'topic-mob-1-1', label: 'Programming fundamentals', type: 'topic' },
            { id: 'topic-mob-1-2', label: 'Data structures', type: 'topic' },
            { id: 'topic-mob-1-3', label: 'Git', type: 'topic' },
            { id: 'topic-mob-1-4', label: 'HTTP and REST APIs', type: 'topic' },
            { id: 'topic-mob-1-5', label: 'UI/UX fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-mob-2',
          label: 'Choose a Development Path',
          type: 'stage',
          stageNumber: 2,
          description: 'Select your ecosystem: native Android, native iOS, or cross-platform.',
          children: [
            {
              id: 'topic-mob-2-android',
              label: 'Android Path',
              type: 'topic',
              description: 'Native Google ecosystem development.',
              children: [
                { id: 'topic-mob-2-android-sub', label: 'Kotlin and Android SDK', type: 'topic' }
              ]
            },
            {
              id: 'topic-mob-2-ios',
              label: 'iOS Path',
              type: 'topic',
              description: 'Native Apple ecosystem development.',
              children: [
                { id: 'topic-mob-2-ios-sub', label: 'Swift and SwiftUI', type: 'topic' }
              ]
            },
            {
              id: 'topic-mob-2-cross',
              label: 'Cross-platform Path',
              type: 'topic',
              description: 'Unified single codebase development.',
              children: [
                { id: 'topic-mob-2-cross-sub', label: 'React Native or Flutter', type: 'topic' }
              ]
            }
          ]
        },
        {
          id: 'stage-mob-3',
          label: 'Interface Development',
          type: 'stage',
          stageNumber: 3,
          description: 'Construct responsive layouts, fluid navigation, and accessible mobile controls.',
          children: [
            { id: 'topic-mob-3-1', label: 'Layouts and navigation', type: 'topic' },
            { id: 'topic-mob-3-2', label: 'State management', type: 'topic' },
            { id: 'topic-mob-3-3', label: 'Forms and input', type: 'topic' },
            { id: 'topic-mob-3-4', label: 'Responsive interfaces', type: 'topic' },
            { id: 'topic-mob-3-5', label: 'Accessibility', type: 'topic' }
          ]
        },
        {
          id: 'stage-mob-4',
          label: 'Application Integration',
          type: 'stage',
          stageNumber: 4,
          description: 'Connect REST endpoints, manage offline caching, and handle session states.',
          children: [
            { id: 'topic-mob-4-1', label: 'API integration', type: 'topic' },
            { id: 'topic-mob-4-2', label: 'Authentication', type: 'topic' },
            { id: 'topic-mob-4-3', label: 'Local storage', type: 'topic' },
            { id: 'topic-mob-4-4', label: 'Error handling', type: 'topic' },
            { id: 'topic-mob-4-5', label: 'Offline and loading states', type: 'topic' }
          ]
        },
        {
          id: 'stage-mob-5',
          label: 'Quality and Device Features',
          type: 'stage',
          stageNumber: 5,
          description: 'Leverage native hardware sensors, camera capabilities, and test suites.',
          children: [
            { id: 'topic-mob-5-1', label: 'Unit and UI testing', type: 'topic' },
            { id: 'topic-mob-5-2', label: 'Debugging', type: 'topic' },
            { id: 'topic-mob-5-3', label: 'Performance profiling', type: 'topic' },
            { id: 'topic-mob-5-4', label: 'Permissions', type: 'topic' },
            { id: 'topic-mob-5-5', label: 'Camera and notifications when needed', type: 'topic' }
          ]
        },
        {
          id: 'stage-mob-6',
          label: 'Release',
          type: 'stage',
          stageNumber: 6,
          description: 'Code sign, prepare release artifacts, and submit to App Store and Google Play.',
          children: [
            { id: 'topic-mob-6-1', label: 'App signing', type: 'topic' },
            { id: 'topic-mob-6-2', label: 'Build configuration', type: 'topic' },
            { id: 'topic-mob-6-3', label: 'Crash reporting', type: 'topic' },
            { id: 'topic-mob-6-4', label: 'Store submission', type: 'topic' },
            { id: 'topic-mob-6-5', label: 'Release management', type: 'topic' },
            { id: 'spec-mob-perf', label: 'Native performance', type: 'specialization', description: '60/120fps UI rendering, memory leaks, and bridge optimization.' },
            { id: 'spec-mob-sec', label: 'Mobile security', type: 'specialization', description: 'Keychain/Keystore encryption, certificate pinning, and biometrics.' },
            { id: 'spec-mob-offline', label: 'Offline-first architecture', type: 'specialization', description: 'Background sync, SQLite/WatermelonDB, and conflict resolution.' }
          ]
        }
      ]
    }
  },

  // 8. Blockchain Developer
  {
    id: 'blockchain-developer',
    title: 'Blockchain Developer',
    description: 'Develop decentralized applications, immutable smart contracts, and cryptographic ledger protocols.',
    icon: 'Link',
    category: 'Development',
    roadmap: {
      id: 'root-blockchain',
      label: 'Blockchain Developer',
      type: 'root',
      description: 'Distributed ledger theory to audited smart contracts and DApp engineering.',
      children: [
        {
          id: 'stage-bc-1',
          label: 'Programming Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Type-safe programming, networking fundamentals, and hashing algorithms.',
          children: [
            { id: 'topic-bc-1-1', label: 'JavaScript or TypeScript', type: 'topic' },
            { id: 'topic-bc-1-2', label: 'Data structures', type: 'topic' },
            { id: 'topic-bc-1-3', label: 'Networking', type: 'topic' },
            { id: 'topic-bc-1-4', label: 'Git', type: 'topic' },
            { id: 'topic-bc-1-5', label: 'Cryptography fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-bc-2',
          label: 'Blockchain Concepts',
          type: 'stage',
          stageNumber: 2,
          description: 'Consensus mechanisms, peer-to-peer ledgers, public key cryptography, and gas.',
          children: [
            { id: 'topic-bc-2-1', label: 'Distributed ledgers', type: 'topic' },
            { id: 'topic-bc-2-2', label: 'Blocks and transactions', type: 'topic' },
            { id: 'topic-bc-2-3', label: 'Consensus concepts', type: 'topic' },
            { id: 'topic-bc-2-4', label: 'Wallets and public keys', type: 'topic' },
            { id: 'topic-bc-2-5', label: 'Gas and transaction fees', type: 'topic' }
          ]
        },
        {
          id: 'stage-bc-3',
          label: 'Smart Contracts',
          type: 'stage',
          stageNumber: 3,
          description: 'Author EVM contracts, manage persistent storage, and emit event logs.',
          children: [
            { id: 'topic-bc-3-1', label: 'Solidity or another chain-appropriate language', type: 'topic' },
            { id: 'topic-bc-3-2', label: 'Contract state', type: 'topic' },
            { id: 'topic-bc-3-3', label: 'Events', type: 'topic' },
            { id: 'topic-bc-3-4', label: 'Access control', type: 'topic' },
            { id: 'topic-bc-3-5', label: 'Development and testing tools', type: 'topic' }
          ]
        },
        {
          id: 'stage-bc-4',
          label: 'Contract Security',
          type: 'stage',
          stageNumber: 4,
          description: 'Prevent exploits, avoid reentrancy bugs, and audit execution logic.',
          children: [
            { id: 'topic-bc-4-1', label: 'Common vulnerabilities', type: 'topic' },
            { id: 'topic-bc-4-2', label: 'Reentrancy', type: 'topic' },
            { id: 'topic-bc-4-3', label: 'Access-control mistakes', type: 'topic' },
            { id: 'topic-bc-4-4', label: 'Testing and auditing fundamentals', type: 'topic' },
            { id: 'topic-bc-4-5', label: 'Test networks', type: 'topic' }
          ]
        },
        {
          id: 'stage-bc-5',
          label: 'DApp Development',
          type: 'stage',
          stageNumber: 5,
          description: 'Integrate Web3 browser wallets, manage RPC calls, and broadcast transactions.',
          children: [
            { id: 'topic-bc-5-1', label: 'Ethers.js or an equivalent library', type: 'topic' },
            { id: 'topic-bc-5-2', label: 'Wallet integration', type: 'topic' },
            { id: 'topic-bc-5-3', label: 'Frontend contract interaction', type: 'topic' },
            { id: 'topic-bc-5-4', label: 'Transaction status handling', type: 'topic' },
            { id: 'topic-bc-5-5', label: 'Event handling', type: 'topic' }
          ]
        },
        {
          id: 'stage-bc-6',
          label: 'Deployment',
          type: 'stage',
          stageNumber: 6,
          description: 'Deploy bytecode to public testnets, verify on block explorers, and monitor.',
          children: [
            { id: 'topic-bc-6-1', label: 'Testnet deployment', type: 'topic' },
            { id: 'topic-bc-6-2', label: 'Contract verification', type: 'topic' },
            { id: 'topic-bc-6-3', label: 'Monitoring', type: 'topic' },
            { id: 'topic-bc-6-4', label: 'Deployment documentation', type: 'topic' },
            { id: 'spec-bc-zk', label: 'Zero-knowledge proofs', type: 'specialization', description: 'zk-SNARKs, privacy protocols, and succinct verification circuits.' },
            { id: 'spec-bc-rust', label: 'Rust-based smart contracts', type: 'specialization', description: 'Solana (Anchor) or Near smart contracts written in Rust.' },
            { id: 'spec-bc-l2', label: 'Layer 2 systems', type: 'specialization', description: 'Rollups (Optimistic & ZK), state channels, and cross-chain bridges.' },
            { id: 'spec-bc-protocol', label: 'Protocol engineering', type: 'specialization', description: 'Consensus client development, mempools, and node infrastructure.' }
          ]
        }
      ]
    }
  },

  // 9. Embedded Systems Engineer
  {
    id: 'embedded-systems-engineer',
    title: 'Embedded Systems Engineer',
    description: 'Program bare-metal microcontrollers, author low-level device drivers, and build real-time hardware systems.',
    icon: 'Radio',
    category: 'Hardware & Embedded',
    roadmap: {
      id: 'root-embedded',
      label: 'Embedded Systems Engineer',
      type: 'root',
      description: 'Electronics fundamentals to real-time operating systems and hardware integration.',
      children: [
        {
          id: 'stage-emb-1',
          label: 'Programming and Electronics',
          type: 'stage',
          stageNumber: 1,
          description: 'Low-level C/C++ memory control, bit manipulation, and digital circuits.',
          children: [
            { id: 'topic-emb-1-1', label: 'C', type: 'topic' },
            { id: 'topic-emb-1-2', label: 'C++', type: 'topic' },
            { id: 'topic-emb-1-3', label: 'Binary and hexadecimal', type: 'topic' },
            { id: 'topic-emb-1-4', label: 'Digital logic', type: 'topic' },
            { id: 'topic-emb-1-5', label: 'Basic circuit concepts', type: 'topic' }
          ]
        },
        {
          id: 'stage-emb-2',
          label: 'Computer Architecture',
          type: 'stage',
          stageNumber: 2,
          description: 'Memory registers, interrupt vector tables, and microcontrollers.',
          children: [
            { id: 'topic-emb-2-1', label: 'Microcontrollers', type: 'topic' },
            { id: 'topic-emb-2-2', label: 'Microprocessors', type: 'topic' },
            { id: 'topic-emb-2-3', label: 'Memory and registers', type: 'topic' },
            { id: 'topic-emb-2-4', label: 'Interrupts', type: 'topic' },
            { id: 'topic-emb-2-5', label: 'GPIO', type: 'topic' }
          ]
        },
        {
          id: 'stage-emb-3',
          label: 'Device Interfaces',
          type: 'stage',
          stageNumber: 3,
          description: 'Communicate across serial buses, read sensors, and drive actuators.',
          children: [
            { id: 'topic-emb-3-1', label: 'UART', type: 'topic' },
            { id: 'topic-emb-3-2', label: 'SPI', type: 'topic' },
            { id: 'topic-emb-3-3', label: 'I2C', type: 'topic' },
            { id: 'topic-emb-3-4', label: 'Timers and PWM', type: 'topic' },
            { id: 'topic-emb-3-5', label: 'Sensors and actuators', type: 'topic' }
          ]
        },
        {
          id: 'stage-emb-4',
          label: 'Firmware Development',
          type: 'stage',
          stageNumber: 4,
          description: 'Write peripheral drivers, parse vendor datasheets, and optimize memory.',
          children: [
            { id: 'topic-emb-4-1', label: 'Drivers', type: 'topic' },
            { id: 'topic-emb-4-2', label: 'Memory constraints', type: 'topic' },
            { id: 'topic-emb-4-3', label: 'Debugging', type: 'topic' },
            { id: 'topic-emb-4-4', label: 'Build systems', type: 'topic' },
            { id: 'topic-emb-4-5', label: 'Hardware datasheets', type: 'topic' }
          ]
        },
        {
          id: 'stage-emb-5',
          label: 'Real-Time Systems',
          type: 'stage',
          stageNumber: 5,
          description: 'Deterministic task scheduling, mutual exclusion, and RTOS primitives.',
          children: [
            { id: 'topic-emb-5-1', label: 'RTOS fundamentals', type: 'topic' },
            { id: 'topic-emb-5-2', label: 'Tasks and scheduling', type: 'topic' },
            { id: 'topic-emb-5-3', label: 'Synchronization', type: 'topic' },
            { id: 'topic-emb-5-4', label: 'Timing constraints', type: 'topic' },
            { id: 'topic-emb-5-5', label: 'Embedded testing', type: 'topic' }
          ]
        },
        {
          id: 'stage-emb-6',
          label: 'Integration',
          type: 'stage',
          stageNumber: 6,
          description: 'Hardware oscilloscope debugging, low-power modes, and firmware flashes.',
          children: [
            { id: 'topic-emb-6-1', label: 'Hardware-software debugging', type: 'topic' },
            { id: 'topic-emb-6-2', label: 'Power management', type: 'topic' },
            { id: 'topic-emb-6-3', label: 'Reliability', type: 'topic' },
            { id: 'topic-emb-6-4', label: 'Firmware deployment', type: 'topic' },
            { id: 'spec-emb-auto', label: 'Automotive systems', type: 'specialization', description: 'CAN bus, AUTOSAR, ISO 26262 functional safety standards.' },
            { id: 'spec-emb-linux', label: 'Embedded Linux', type: 'specialization', description: 'Kernel modules, Yocto Project, Buildroot, and device trees.' },
            { id: 'spec-emb-iot', label: 'IoT devices', type: 'specialization', description: 'BLE, LoRaWAN, and secure embedded cloud telemetry.' },
            { id: 'spec-emb-robotics', label: 'Robotics', type: 'specialization', description: 'Motor controllers, encoder feedback, and actuator closed-loops.' }
          ]
        }
      ]
    }
  },

  // 10. UI/UX Designer
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    description: 'Craft intuitive user interfaces, design systems, interactive prototypes, and validated digital user experiences.',
    icon: 'Palette',
    category: 'Design & Product',
    roadmap: {
      id: 'root-ui-ux',
      label: 'UI/UX Designer',
      type: 'root',
      description: 'Visual design foundations to user research, design systems, and portfolio case studies.',
      children: [
        {
          id: 'stage-des-1',
          label: 'Design Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Layout grids, typographic hierarchy, color contrast, and WCAG accessibility.',
          children: [
            { id: 'topic-des-1-1', label: 'Visual hierarchy', type: 'topic' },
            { id: 'topic-des-1-2', label: 'Typography', type: 'topic' },
            { id: 'topic-des-1-3', label: 'Color theory', type: 'topic' },
            { id: 'topic-des-1-4', label: 'Spacing and layout', type: 'topic' },
            { id: 'topic-des-1-5', label: 'Accessibility fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-des-2',
          label: 'User Research',
          type: 'stage',
          stageNumber: 2,
          description: 'Conduct qualitative interviews, journey maps, and heuristic evaluations.',
          children: [
            { id: 'topic-des-2-1', label: 'User interviews', type: 'topic' },
            { id: 'topic-des-2-2', label: 'Personas and user needs', type: 'topic' },
            { id: 'topic-des-2-3', label: 'Journey mapping', type: 'topic' },
            { id: 'topic-des-2-4', label: 'Information architecture', type: 'topic' },
            { id: 'topic-des-2-5', label: 'Usability principles', type: 'topic' }
          ]
        },
        {
          id: 'stage-des-3',
          label: 'Interface Design',
          type: 'stage',
          stageNumber: 3,
          description: 'From low-fidelity wireframes to polished high-fidelity reusable components.',
          children: [
            { id: 'topic-des-3-1', label: 'Wireframes', type: 'topic' },
            { id: 'topic-des-3-2', label: 'High-fidelity UI', type: 'topic' },
            { id: 'topic-des-3-3', label: 'Responsive layouts', type: 'topic' },
            { id: 'topic-des-3-4', label: 'Components', type: 'topic' },
            { id: 'topic-des-3-5', label: 'Design systems', type: 'topic' }
          ]
        },
        {
          id: 'stage-des-4',
          label: 'Prototyping',
          type: 'stage',
          stageNumber: 4,
          description: 'Build animated prototypes, complex variants, and developer handoff specs.',
          children: [
            { id: 'topic-des-4-1', label: 'Figma fundamentals', type: 'topic' },
            { id: 'topic-des-4-2', label: 'Interactive prototypes', type: 'topic' },
            { id: 'topic-des-4-3', label: 'Design variants', type: 'topic' },
            { id: 'topic-des-4-4', label: 'Interaction patterns', type: 'topic' },
            { id: 'topic-des-4-5', label: 'Handoff specifications', type: 'topic' }
          ]
        },
        {
          id: 'stage-des-5',
          label: 'Validation',
          type: 'stage',
          stageNumber: 5,
          description: 'Test prototypes with real participants, analyze friction, and iterate.',
          children: [
            { id: 'topic-des-5-1', label: 'Usability testing', type: 'topic' },
            { id: 'topic-des-5-2', label: 'Feedback analysis', type: 'topic' },
            { id: 'topic-des-5-3', label: 'Accessibility checks', type: 'topic' },
            { id: 'topic-des-5-4', label: 'Iteration', type: 'topic' },
            { id: 'topic-des-5-5', label: 'Design documentation', type: 'topic' }
          ]
        },
        {
          id: 'stage-des-6',
          label: 'Portfolio',
          type: 'stage',
          stageNumber: 6,
          description: 'Showcase design rationale, business outcomes, and cross-functional impact.',
          children: [
            { id: 'topic-des-6-1', label: 'Problem framing', type: 'topic' },
            { id: 'topic-des-6-2', label: 'Design decisions', type: 'topic' },
            { id: 'topic-des-6-3', label: 'Case-study storytelling', type: 'topic' },
            { id: 'topic-des-6-4', label: 'Outcomes and limitations', type: 'topic' },
            { id: 'topic-des-6-5', label: 'Developer collaboration', type: 'topic' },
            { id: 'spec-des-uxr', label: 'UX research', type: 'specialization', description: 'Mixed-methods research, diary studies, and quantitative usability metrics.' },
            { id: 'spec-des-prod', label: 'Product design', type: 'specialization', description: 'Product metrics, growth loops, and business strategy alignment.' },
            { id: 'spec-des-ds', label: 'Design systems', type: 'specialization', description: 'Design tokens, token pipelines, multi-brand theming, and governance.' },
            { id: 'spec-des-ixd', label: 'Interaction design', type: 'specialization', description: 'Micro-animations, GSAP motion curves, and gestural interactions.' }
          ]
        }
      ]
    }
  },

  // 11. Software Architect
  {
    id: 'software-architect',
    title: 'Software Architect',
    description: 'Design distributed software topologies, evaluate trade-offs, and guide enterprise technical strategy.',
    icon: 'Compass',
    category: 'Development',
    roadmap: {
      id: 'root-architect',
      label: 'Software Architect',
      type: 'root',
      description: 'Software design principles to large-scale distributed systems and executive leadership.',
      children: [
        {
          id: 'stage-arc-1',
          label: 'Development Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Deep programming mastery, algorithmic analysis, and software principles.',
          children: [
            { id: 'topic-arc-1-1', label: 'Programming depth', type: 'topic' },
            { id: 'topic-arc-1-2', label: 'Data structures and algorithms', type: 'topic' },
            { id: 'topic-arc-1-3', label: 'Software design principles', type: 'topic' },
            { id: 'topic-arc-1-4', label: 'Testing', type: 'topic' },
            { id: 'topic-arc-1-5', label: 'Version control', type: 'topic' }
          ]
        },
        {
          id: 'stage-arc-2',
          label: 'Design and Architecture',
          type: 'stage',
          stageNumber: 2,
          description: 'Object-oriented patterns, modular boundaries, and domain-driven design.',
          children: [
            { id: 'topic-arc-2-1', label: 'SOLID principles', type: 'topic' },
            { id: 'topic-arc-2-2', label: 'Design patterns', type: 'topic' },
            { id: 'topic-arc-2-3', label: 'Modularity', type: 'topic' },
            { id: 'topic-arc-2-4', label: 'Layered architecture', type: 'topic' },
            { id: 'topic-arc-2-5', label: 'Domain modeling', type: 'topic' }
          ]
        },
        {
          id: 'stage-arc-3',
          label: 'System Design',
          type: 'stage',
          stageNumber: 3,
          description: 'Scalable data storage, message brokers, caching tiers, and API protocols.',
          children: [
            { id: 'topic-arc-3-1', label: 'API design', type: 'topic' },
            { id: 'topic-arc-3-2', label: 'Database design', type: 'topic' },
            { id: 'topic-arc-3-3', label: 'Caching', type: 'topic' },
            { id: 'topic-arc-3-4', label: 'Queues and messaging', type: 'topic' },
            { id: 'topic-arc-3-5', label: 'Distributed systems fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-arc-4',
          label: 'Architecture Trade-offs',
          type: 'stage',
          stageNumber: 4,
          description: 'Evaluate CAP theorem, consistency models, microservices vs monoliths.',
          children: [
            { id: 'topic-arc-4-1', label: 'Monoliths and microservices', type: 'topic' },
            { id: 'topic-arc-4-2', label: 'Scalability', type: 'topic' },
            { id: 'topic-arc-4-3', label: 'Consistency and availability', type: 'topic' },
            { id: 'topic-arc-4-4', label: 'Fault tolerance', type: 'topic' },
            { id: 'topic-arc-4-5', label: 'Security', type: 'topic' }
          ]
        },
        {
          id: 'stage-arc-5',
          label: 'Cloud and Operations',
          type: 'stage',
          stageNumber: 5,
          description: 'Infrastructure resilience, distributed telemetry, and disaster recovery.',
          children: [
            { id: 'topic-arc-5-1', label: 'Deployment architecture', type: 'topic' },
            { id: 'topic-arc-5-2', label: 'Observability', type: 'topic' },
            { id: 'topic-arc-5-3', label: 'Reliability', type: 'topic' },
            { id: 'topic-arc-5-4', label: 'Capacity planning', type: 'topic' },
            { id: 'topic-arc-5-5', label: 'Disaster recovery', type: 'topic' }
          ]
        },
        {
          id: 'stage-arc-6',
          label: 'Technical Leadership',
          type: 'stage',
          stageNumber: 6,
          description: 'Author Architecture Decision Records, steer design reviews, and guide teams.',
          children: [
            { id: 'topic-arc-6-1', label: 'Architecture decision records', type: 'topic' },
            { id: 'topic-arc-6-2', label: 'Technical documentation', type: 'topic' },
            { id: 'topic-arc-6-3', label: 'Design reviews', type: 'topic' },
            { id: 'topic-arc-6-4', label: 'Risk evaluation', type: 'topic' },
            { id: 'topic-arc-6-5', label: 'Cross-team alignment', type: 'topic' },
            { id: 'spec-arc-cloud', label: 'Cloud architecture', type: 'specialization', description: 'Multi-cloud strategy, cost optimization, and landing zones.' },
            { id: 'spec-arc-enterprise', label: 'Enterprise architecture', type: 'specialization', description: 'TOGAF, business capability mapping, and legacy modernization.' },
            { id: 'spec-arc-platform', label: 'Platform architecture', type: 'specialization', description: 'Shared developer infrastructure, SDKs, and platform APIs.' },
            { id: 'spec-arc-sec', label: 'Security architecture', type: 'specialization', description: 'Zero trust architecture, threat modeling, and regulatory compliance.' }
          ]
        }
      ]
    }
  },

  // 12. Game Developer
  {
    id: 'game-developer',
    title: 'Game Developer',
    description: 'Program real-time game engines, graphics pipelines, interactive mechanics, and playable game experiences.',
    icon: 'Gamepad2',
    category: 'Development',
    roadmap: {
      id: 'root-game',
      label: 'Game Developer',
      type: 'root',
      description: 'Programming fundamentals to 3D graphics rendering, gameplay physics, and publishing.',
      children: [
        {
          id: 'stage-gm-1',
          label: 'Programming Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'High-performance C#/C++ programming, vector mathematics, and mechanics.',
          children: [
            { id: 'topic-gm-1-1', label: 'C# or C++', type: 'topic' },
            { id: 'topic-gm-1-2', label: 'Data structures', type: 'topic' },
            { id: 'topic-gm-1-3', label: 'Vector mathematics', type: 'topic' },
            { id: 'topic-gm-1-4', label: 'Basic physics', type: 'topic' },
            { id: 'topic-gm-1-5', label: 'Git', type: 'topic' }
          ]
        },
        {
          id: 'stage-gm-2',
          label: 'Game Engine',
          type: 'stage',
          stageNumber: 2,
          description: 'Master engine loops, game entities, scene graphs, and input systems.',
          children: [
            { id: 'topic-gm-2-1', label: 'Unity or Unreal Engine', type: 'topic' },
            { id: 'topic-gm-2-2', label: 'Scenes and objects', type: 'topic' },
            { id: 'topic-gm-2-3', label: 'Components', type: 'topic' },
            { id: 'topic-gm-2-4', label: 'Input handling', type: 'topic' },
            { id: 'topic-gm-2-5', label: 'Game loop', type: 'topic' }
          ]
        },
        {
          id: 'stage-gm-3',
          label: 'Gameplay Systems',
          type: 'stage',
          stageNumber: 3,
          description: 'Movement controllers, collision detection, game state, and sound design.',
          children: [
            { id: 'topic-gm-3-1', label: 'Movement and controls', type: 'topic' },
            { id: 'topic-gm-3-2', label: 'Collision detection', type: 'topic' },
            { id: 'topic-gm-3-3', label: 'Game state', type: 'topic' },
            { id: 'topic-gm-3-4', label: 'UI and menus', type: 'topic' },
            { id: 'topic-gm-3-5', label: 'Audio integration', type: 'topic' }
          ]
        },
        {
          id: 'stage-gm-4',
          label: 'Graphics and Physics',
          type: 'stage',
          stageNumber: 4,
          description: '3D spatial math, shader materials, lighting systems, and rigid-body simulations.',
          children: [
            { id: 'topic-gm-4-1', label: '3D mathematics', type: 'topic' },
            { id: 'topic-gm-4-2', label: 'Materials and lighting', type: 'topic' },
            { id: 'topic-gm-4-3', label: 'Animation', type: 'topic' },
            { id: 'topic-gm-4-4', label: 'Physics simulation', type: 'topic' },
            { id: 'topic-gm-4-5', label: 'Rendering fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-gm-5',
          label: 'Quality and Performance',
          type: 'stage',
          stageNumber: 5,
          description: 'Frame profiling, draw-call batching, memory optimization, and debugging.',
          children: [
            { id: 'topic-gm-5-1', label: 'Profiling', type: 'topic' },
            { id: 'topic-gm-5-2', label: 'Memory optimization', type: 'topic' },
            { id: 'topic-gm-5-3', label: 'Testing', type: 'topic' },
            { id: 'topic-gm-5-4', label: 'Debugging', type: 'topic' },
            { id: 'topic-gm-5-5', label: 'Build configuration', type: 'topic' }
          ]
        },
        {
          id: 'stage-gm-6',
          label: 'Publishing',
          type: 'stage',
          stageNumber: 6,
          description: 'Package binaries, satisfy target platform requirements, and release games.',
          children: [
            { id: 'topic-gm-6-1', label: 'Packaging', type: 'topic' },
            { id: 'topic-gm-6-2', label: 'Platform requirements', type: 'topic' },
            { id: 'topic-gm-6-3', label: 'Release builds', type: 'topic' },
            { id: 'topic-gm-6-4', label: 'Portfolio projects', type: 'topic' },
            { id: 'topic-gm-6-5', label: 'Version management', type: 'topic' },
            { id: 'spec-gm-gameplay', label: 'Gameplay engineering', type: 'specialization', description: 'Character ability systems, quest engines, and combat mechanics.' },
            { id: 'spec-gm-graphics', label: 'Graphics programming', type: 'specialization', description: 'Custom HLSL/GLSL shaders, ray tracing, and compute pipelines.' },
            { id: 'spec-gm-multiplayer', label: 'Multiplayer systems', type: 'specialization', description: 'Client-side prediction, lag compensation, and authoritative netcode.' },
            { id: 'spec-gm-ai', label: 'Game AI', type: 'specialization', description: 'Behavior trees, finite state machines, and NavMesh pathfinding.' }
          ]
        }
      ]
    }
  },

  // 13. QA / Test Automation Engineer
  {
    id: 'qa-test-automation-engineer',
    title: 'QA / Test Automation Engineer',
    description: 'Engineer end-to-end testing frameworks, automate regression suites, and guarantee release software quality.',
    icon: 'CheckCircle',
    category: 'Development',
    roadmap: {
      id: 'root-qa',
      label: 'QA / Test Automation Engineer',
      type: 'root',
      description: 'Testing fundamentals and manual test design to CI automated test harnesses.',
      children: [
        {
          id: 'stage-qa-1',
          label: 'Software Fundamentals',
          type: 'stage',
          stageNumber: 1,
          description: 'SDLC workflows, verification concepts, and systematic bug reporting.',
          children: [
            { id: 'topic-qa-1-1', label: 'Software development lifecycle', type: 'topic' },
            { id: 'topic-qa-1-2', label: 'Testing concepts', type: 'topic' },
            { id: 'topic-qa-1-3', label: 'Requirements analysis', type: 'topic' },
            { id: 'topic-qa-1-4', label: 'Bug reporting', type: 'topic' },
            { id: 'topic-qa-1-5', label: 'Basic programming', type: 'topic' }
          ]
        },
        {
          id: 'stage-qa-2',
          label: 'Manual Testing',
          type: 'stage',
          stageNumber: 2,
          description: 'Design exhaustive test scenarios, edge boundary tests, and exploratory matrices.',
          children: [
            { id: 'topic-qa-2-1', label: 'Test scenarios', type: 'topic' },
            { id: 'topic-qa-2-2', label: 'Test cases', type: 'topic' },
            { id: 'topic-qa-2-3', label: 'Exploratory testing', type: 'topic' },
            { id: 'topic-qa-2-4', label: 'Boundary-value analysis', type: 'topic' },
            { id: 'topic-qa-2-5', label: 'Regression testing', type: 'topic' }
          ]
        },
        {
          id: 'stage-qa-3',
          label: 'Programming for Testing',
          type: 'stage',
          stageNumber: 3,
          description: 'Harness scripting languages, assert conditions, mock data, and call APIs.',
          children: [
            { id: 'topic-qa-3-1', label: 'Python, Java, or TypeScript', type: 'topic' },
            { id: 'topic-qa-3-2', label: 'Assertions', type: 'topic' },
            { id: 'topic-qa-3-3', label: 'Test data', type: 'topic' },
            { id: 'topic-qa-3-4', label: 'API fundamentals', type: 'topic' },
            { id: 'topic-qa-3-5', label: 'Git', type: 'topic' }
          ]
        },
        {
          id: 'stage-qa-4',
          label: 'Automation',
          type: 'stage',
          stageNumber: 4,
          description: 'Author browser test scripts using modern frameworks and Page Object models.',
          children: [
            { id: 'topic-qa-4-1', label: 'Playwright, Cypress, or Selenium', type: 'topic' },
            { id: 'topic-qa-4-2', label: 'Locators and selectors', type: 'topic' },
            { id: 'topic-qa-4-3', label: 'Fixtures', type: 'topic' },
            { id: 'topic-qa-4-4', label: 'Page-object patterns where useful', type: 'topic' },
            { id: 'topic-qa-4-5', label: 'Test reporting', type: 'topic' }
          ]
        },
        {
          id: 'stage-qa-5',
          label: 'Advanced Testing',
          type: 'stage',
          stageNumber: 5,
          description: 'Automate REST endpoints, validate DB state, and eliminate flaky test runs.',
          children: [
            { id: 'topic-qa-5-1', label: 'API automation', type: 'topic' },
            { id: 'topic-qa-5-2', label: 'Database validation', type: 'topic' },
            { id: 'topic-qa-5-3', label: 'Mocking', type: 'topic' },
            { id: 'topic-qa-5-4', label: 'Integration testing', type: 'topic' },
            { id: 'topic-qa-5-5', label: 'Flaky-test diagnosis', type: 'topic' }
          ]
        },
        {
          id: 'stage-qa-6',
          label: 'CI and Quality',
          type: 'stage',
          stageNumber: 6,
          description: 'Integrate automated test matrices into CI pipelines and monitor test health.',
          children: [
            { id: 'topic-qa-6-1', label: 'CI integration', type: 'topic' },
            { id: 'topic-qa-6-2', label: 'Parallel testing', type: 'topic' },
            { id: 'topic-qa-6-3', label: 'Test environments', type: 'topic' },
            { id: 'topic-qa-6-4', label: 'Quality metrics', type: 'topic' },
            { id: 'topic-qa-6-5', label: 'Failure triage', type: 'topic' },
            { id: 'spec-qa-perf', label: 'Performance testing', type: 'specialization', description: 'Load, stress, and endurance testing with k6 or JMeter.' },
            { id: 'spec-qa-mob', label: 'Mobile automation', type: 'specialization', description: 'Appium, Detox, and real-device cloud farm automation.' },
            { id: 'spec-qa-sec', label: 'Security testing', type: 'specialization', description: 'DAST scans, OWASP ZAP automation, and dependency security checks.' },
            { id: 'spec-qa-a11y', label: 'Accessibility testing', type: 'specialization', description: 'Axe-core, screen readers, and automated WCAG 2.1 compliance.' }
          ]
        }
      ]
    }
  },

  // 14. Site Reliability Engineer (SRE)
  {
    id: 'site-reliability-engineer',
    title: 'Site Reliability Engineer (SRE)',
    description: 'Ensure large-scale distributed system availability, automate operational recovery, and define SLO budgets.',
    icon: 'Activity',
    category: 'Cloud & DevOps',
    roadmap: {
      id: 'root-sre',
      label: 'Site Reliability Engineer (SRE)',
      type: 'root',
      description: 'Systems internals and observability to error budget governance and incident automation.',
      children: [
        {
          id: 'stage-sre-1',
          label: 'Systems Fundamentals',
          type: 'stage',
          stageNumber: 1,
          description: 'Linux kernel internals, TCP networking, memory management, and scripting.',
          children: [
            { id: 'topic-sre-1-1', label: 'Linux internals', type: 'topic' },
            { id: 'topic-sre-1-2', label: 'Networking and DNS', type: 'topic' },
            { id: 'topic-sre-1-3', label: 'Processes and memory', type: 'topic' },
            { id: 'topic-sre-1-4', label: 'Bash or Python', type: 'topic' },
            { id: 'topic-sre-1-5', label: 'Git', type: 'topic' }
          ]
        },
        {
          id: 'stage-sre-2',
          label: 'Software and Infrastructure',
          type: 'stage',
          stageNumber: 2,
          description: 'Understand distributed architectures, containerization, and cloud primitives.',
          children: [
            { id: 'topic-sre-2-1', label: 'HTTP and APIs', type: 'topic' },
            { id: 'topic-sre-2-2', label: 'Distributed systems', type: 'topic' },
            { id: 'topic-sre-2-3', label: 'Cloud infrastructure', type: 'topic' },
            { id: 'topic-sre-2-4', label: 'Containers', type: 'topic' },
            { id: 'topic-sre-2-5', label: 'Deployment fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-sre-3',
          label: 'Observability',
          type: 'stage',
          stageNumber: 3,
          description: 'Implement distributed tracing, telemetry metrics, logs, and targeted alerts.',
          children: [
            { id: 'topic-sre-3-1', label: 'Logs', type: 'topic' },
            { id: 'topic-sre-3-2', label: 'Metrics', type: 'topic' },
            { id: 'topic-sre-3-3', label: 'Distributed tracing', type: 'topic' },
            { id: 'topic-sre-3-4', label: 'Prometheus and Grafana', type: 'topic' },
            { id: 'topic-sre-3-5', label: 'Alerting', type: 'topic' }
          ]
        },
        {
          id: 'stage-sre-4',
          label: 'Reliability Engineering',
          type: 'stage',
          stageNumber: 4,
          description: 'Quantify service uptime with SLIs, define SLO targets, and spend error budgets.',
          children: [
            { id: 'topic-sre-4-1', label: 'Service-level indicators', type: 'topic' },
            { id: 'topic-sre-4-2', label: 'Service-level objectives', type: 'topic' },
            { id: 'topic-sre-4-3', label: 'Error budgets', type: 'topic' },
            { id: 'topic-sre-4-4', label: 'Capacity planning', type: 'topic' },
            { id: 'topic-sre-4-5', label: 'Reliability testing', type: 'topic' }
          ]
        },
        {
          id: 'stage-sre-5',
          label: 'Incident Management',
          type: 'stage',
          stageNumber: 5,
          description: 'Lead outage triage, conduct blameless postmortems, and maintain runbooks.',
          children: [
            { id: 'topic-sre-5-1', label: 'Incident response', type: 'topic' },
            { id: 'topic-sre-5-2', label: 'Troubleshooting', type: 'topic' },
            { id: 'topic-sre-5-3', label: 'Root-cause analysis', type: 'topic' },
            { id: 'topic-sre-5-4', label: 'Blameless postmortems', type: 'topic' },
            { id: 'topic-sre-5-5', label: 'Runbooks', type: 'topic' }
          ]
        },
        {
          id: 'stage-sre-6',
          label: 'Automation',
          type: 'stage',
          stageNumber: 6,
          description: 'Eliminate repetitive toil, build self-healing automation, and test resilience.',
          children: [
            { id: 'topic-sre-6-1', label: 'Toil reduction', type: 'topic' },
            { id: 'topic-sre-6-2', label: 'Automated recovery', type: 'topic' },
            { id: 'topic-sre-6-3', label: 'Deployment safety', type: 'topic' },
            { id: 'topic-sre-6-4', label: 'Resilience testing', type: 'topic' },
            { id: 'topic-sre-6-5', label: 'Operational tooling', type: 'topic' },
            { id: 'spec-sre-platform', label: 'Platform engineering', type: 'specialization', description: 'Internal developer platforms, self-healing orchestrators, and service meshes.' },
            { id: 'spec-sre-cloud', label: 'Cloud infrastructure', type: 'specialization', description: 'Multi-cloud disaster recovery, chaos engineering, and network fabrics.' },
            { id: 'spec-sre-perf', label: 'Performance engineering', type: 'specialization', description: 'Kernel tuning, TCP optimization, eBPF telemetry, and CPU profiling.' }
          ]
        }
      ]
    }
  },

  // 15. Technical Product Manager
  {
    id: 'technical-product-manager',
    title: 'Technical Product Manager',
    description: 'Lead technical product discovery, align engineering roadmaps, define metrics, and ship customer value.',
    icon: 'Briefcase',
    category: 'Design & Product',
    roadmap: {
      id: 'root-tpm',
      label: 'Technical Product Manager',
      type: 'root',
      description: 'Product discovery and market analysis to technical execution and business outcomes.',
      children: [
        {
          id: 'stage-tpm-1',
          label: 'Product Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Identify unmet user pain points, define value propositions, and scope requirements.',
          children: [
            { id: 'topic-tpm-1-1', label: 'Product lifecycle', type: 'topic' },
            { id: 'topic-tpm-1-2', label: 'User problems', type: 'topic' },
            { id: 'topic-tpm-1-3', label: 'Customer discovery', type: 'topic' },
            { id: 'topic-tpm-1-4', label: 'Value propositions', type: 'topic' },
            { id: 'topic-tpm-1-5', label: 'Product requirements', type: 'topic' }
          ]
        },
        {
          id: 'stage-tpm-2',
          label: 'Research and Analysis',
          type: 'stage',
          stageNumber: 2,
          description: 'Analyze competitive landscapes, interview customers, and inspect product funnels.',
          children: [
            { id: 'topic-tpm-2-1', label: 'User interviews', type: 'topic' },
            { id: 'topic-tpm-2-2', label: 'Market research', type: 'topic' },
            { id: 'topic-tpm-2-3', label: 'Competitor analysis', type: 'topic' },
            { id: 'topic-tpm-2-4', label: 'Product analytics', type: 'topic' },
            { id: 'topic-tpm-2-5', label: 'Metrics and funnels', type: 'topic' }
          ]
        },
        {
          id: 'stage-tpm-3',
          label: 'Technical Literacy',
          type: 'stage',
          stageNumber: 3,
          description: 'Understand system architectures, database schemas, APIs, and engineering trade-offs.',
          children: [
            { id: 'topic-tpm-3-1', label: 'APIs', type: 'topic' },
            { id: 'topic-tpm-3-2', label: 'Databases', type: 'topic' },
            { id: 'topic-tpm-3-3', label: 'System architecture fundamentals', type: 'topic' },
            { id: 'topic-tpm-3-4', label: 'Software development lifecycle', type: 'topic' },
            { id: 'topic-tpm-3-5', label: 'Technical trade-offs', type: 'topic' }
          ]
        },
        {
          id: 'stage-tpm-4',
          label: 'Planning and Prioritization',
          type: 'stage',
          stageNumber: 4,
          description: 'Structure feature roadmaps, write unambiguous acceptance criteria, and use RICE.',
          children: [
            { id: 'topic-tpm-4-1', label: 'Product roadmaps', type: 'topic' },
            { id: 'topic-tpm-4-2', label: 'User stories', type: 'topic' },
            { id: 'topic-tpm-4-3', label: 'Acceptance criteria', type: 'topic' },
            { id: 'topic-tpm-4-4', label: 'Prioritization frameworks', type: 'topic' },
            { id: 'topic-tpm-4-5', label: 'Agile and Scrum', type: 'topic' }
          ]
        },
        {
          id: 'stage-tpm-5',
          label: 'Delivery',
          type: 'stage',
          stageNumber: 5,
          description: 'Facilitate sprint cadences, unblock dependencies, and orchestrate releases.',
          children: [
            { id: 'topic-tpm-5-1', label: 'Sprint planning', type: 'topic' },
            { id: 'topic-tpm-5-2', label: 'Cross-functional collaboration', type: 'topic' },
            { id: 'topic-tpm-5-3', label: 'Risk and dependency management', type: 'topic' },
            { id: 'topic-tpm-5-4', label: 'Release planning', type: 'topic' },
            { id: 'topic-tpm-5-5', label: 'Feedback loops', type: 'topic' }
          ]
        },
        {
          id: 'stage-tpm-6',
          label: 'Product Outcomes',
          type: 'stage',
          stageNumber: 6,
          description: 'Measure North Star metrics, run A/B experiments, and report impact to executives.',
          children: [
            { id: 'topic-tpm-6-1', label: 'KPI definition', type: 'topic' },
            { id: 'topic-tpm-6-2', label: 'Experiment interpretation', type: 'topic' },
            { id: 'topic-tpm-6-3', label: 'Adoption and retention', type: 'topic' },
            { id: 'topic-tpm-6-4', label: 'Stakeholder communication', type: 'topic' },
            { id: 'topic-tpm-6-5', label: 'Iteration decisions', type: 'topic' },
            { id: 'spec-tpm-ai', label: 'AI product management', type: 'specialization', description: 'LLM evaluation benchmarks, prompt evaluation, and AI ethics.' },
            { id: 'spec-tpm-devtools', label: 'Developer tools', type: 'specialization', description: 'Developer experience, CLI tooling, API product design, and documentation.' },
            { id: 'spec-tpm-platform', label: 'Platform products', type: 'specialization', description: 'Internal platform capabilities, API monetization, and shared services.' },
            { id: 'spec-tpm-growth', label: 'Growth product management', type: 'specialization', description: 'Conversion funnels, viral acquisition loops, and activation experiments.' }
          ]
        }
      ]
    }
  },

  // 16. NLP Engineer
  {
    id: 'nlp-engineer',
    title: 'NLP Engineer',
    description: 'Build natural language processing systems, fine-tune transformer models, and deploy production LLM pipelines.',
    icon: 'MessageSquare',
    category: 'AI & Data',
    roadmap: {
      id: 'root-nlp',
      label: 'NLP Engineer',
      type: 'root',
      description: 'Linguistic preprocessing to modern Transformer LLMs and low-latency inference APIs.',
      children: [
        {
          id: 'stage-nlp-1',
          label: 'Programming and Mathematics',
          type: 'stage',
          stageNumber: 1,
          description: 'Python mastery, linear algebra, discrete probability, and text data structures.',
          children: [
            { id: 'topic-nlp-1-1', label: 'Python', type: 'topic' },
            { id: 'topic-nlp-1-2', label: 'Probability and statistics', type: 'topic' },
            { id: 'topic-nlp-1-3', label: 'Linear algebra', type: 'topic' },
            { id: 'topic-nlp-1-4', label: 'Data structures', type: 'topic' },
            { id: 'topic-nlp-1-5', label: 'Git', type: 'topic' }
          ]
        },
        {
          id: 'stage-nlp-2',
          label: 'Text Processing',
          type: 'stage',
          stageNumber: 2,
          description: 'Tokenization algorithms (BPE, WordPiece), text normalization, and regex pipelines.',
          children: [
            { id: 'topic-nlp-2-1', label: 'Tokenization', type: 'topic' },
            { id: 'topic-nlp-2-2', label: 'Normalization', type: 'topic' },
            { id: 'topic-nlp-2-3', label: 'Stemming and lemmatization', type: 'topic' },
            { id: 'topic-nlp-2-4', label: 'Regular expressions', type: 'topic' },
            { id: 'topic-nlp-2-5', label: 'Text datasets', type: 'topic' }
          ]
        },
        {
          id: 'stage-nlp-3',
          label: 'Classical NLP',
          type: 'stage',
          stageNumber: 3,
          description: 'Vector representations, term frequencies, entity extraction, and IR algorithms.',
          children: [
            { id: 'topic-nlp-3-1', label: 'Bag of words', type: 'topic' },
            { id: 'topic-nlp-3-2', label: 'TF-IDF', type: 'topic' },
            { id: 'topic-nlp-3-3', label: 'Text classification', type: 'topic' },
            { id: 'topic-nlp-3-4', label: 'Named entity recognition', type: 'topic' },
            { id: 'topic-nlp-3-5', label: 'Information retrieval', type: 'topic' }
          ]
        },
        {
          id: 'stage-nlp-4',
          label: 'Deep Learning',
          type: 'stage',
          stageNumber: 4,
          description: 'Vector embeddings (Word2Vec), self-attention mechanisms, and PyTorch models.',
          children: [
            { id: 'topic-nlp-4-1', label: 'Embeddings', type: 'topic' },
            { id: 'topic-nlp-4-2', label: 'Sequence models', type: 'topic' },
            { id: 'topic-nlp-4-3', label: 'Attention', type: 'topic' },
            { id: 'topic-nlp-4-4', label: 'Transformers', type: 'topic' },
            { id: 'topic-nlp-4-5', label: 'PyTorch', type: 'topic' }
          ]
        },
        {
          id: 'stage-nlp-5',
          label: 'Language Models',
          type: 'stage',
          stageNumber: 5,
          description: 'Fine-tune pretrained foundation models, construct RAG pipelines, and benchmark.',
          children: [
            { id: 'topic-nlp-5-1', label: 'Pretrained models', type: 'topic' },
            { id: 'topic-nlp-5-2', label: 'Fine-tuning', type: 'topic' },
            { id: 'topic-nlp-5-3', label: 'Prompt design', type: 'topic' },
            { id: 'topic-nlp-5-4', label: 'Retrieval-augmented generation', type: 'topic' },
            { id: 'topic-nlp-5-5', label: 'Model evaluation', type: 'topic' }
          ]
        },
        {
          id: 'stage-nlp-6',
          label: 'Production NLP',
          type: 'stage',
          stageNumber: 6,
          description: 'Serve low-latency inference endpoints, manage prompt drifts, and optimize token costs.',
          children: [
            { id: 'topic-nlp-6-1', label: 'Inference APIs', type: 'topic' },
            { id: 'topic-nlp-6-2', label: 'Data and model versioning', type: 'topic' },
            { id: 'topic-nlp-6-3', label: 'Latency and cost', type: 'topic' },
            { id: 'topic-nlp-6-4', label: 'Evaluation datasets', type: 'topic' },
            { id: 'topic-nlp-6-5', label: 'Monitoring', type: 'topic' },
            { id: 'spec-nlp-search', label: 'Search and ranking', type: 'specialization', description: 'Semantic search, hybrid BM25 + dense vector ranking, and cross-encoders.' },
            { id: 'spec-nlp-chat', label: 'Conversational AI', type: 'specialization', description: 'Multi-turn dialogue state tracking, guardrails, and agentic tool use.' },
            { id: 'spec-nlp-speech', label: 'Speech and language', type: 'specialization', description: 'Automatic speech recognition (Whisper), phonemes, and text-to-speech.' },
            { id: 'spec-nlp-multi', label: 'Multilingual NLP', type: 'specialization', description: 'Cross-lingual transfer learning, machine translation, and low-resource NLP.' }
          ]
        }
      ]
    }
  },

  // 17. Robotics Engineer
  {
    id: 'robotics-engineer',
    title: 'Robotics Engineer',
    description: 'Build autonomous robotic systems, program forward/inverse kinematics, sensor integration, and motion planning.',
    icon: 'Bot',
    category: 'Hardware & Embedded',
    roadmap: {
      id: 'root-robotics',
      label: 'Robotics Engineer',
      type: 'root',
      description: 'Applied physics and linear algebra to ROS 2 perception, SLAM, and hardware integration.',
      children: [
        {
          id: 'stage-rob-1',
          label: 'Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Core modern C++/Python, physics simulation, calculus, and circuit analysis.',
          children: [
            { id: 'topic-rob-1-1', label: 'Python and C++', type: 'topic' },
            { id: 'topic-rob-1-2', label: 'Linear algebra', type: 'topic' },
            { id: 'topic-rob-1-3', label: 'Calculus', type: 'topic' },
            { id: 'topic-rob-1-4', label: 'Physics', type: 'topic' },
            { id: 'topic-rob-1-5', label: 'Basic electronics', type: 'topic' }
          ]
        },
        {
          id: 'stage-rob-2',
          label: 'Robotics Mathematics',
          type: 'stage',
          stageNumber: 2,
          description: 'Coordinate transformation frames, forward/inverse kinematics, and spatial dynamics.',
          children: [
            { id: 'topic-rob-2-1', label: 'Coordinate frames', type: 'topic' },
            { id: 'topic-rob-2-2', label: 'Kinematics', type: 'topic' },
            { id: 'topic-rob-2-3', label: 'Dynamics', type: 'topic' },
            { id: 'topic-rob-2-4', label: 'Rotation representations', type: 'topic' },
            { id: 'topic-rob-2-5', label: 'Motion planning fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-rob-3',
          label: 'Hardware and Sensors',
          type: 'stage',
          stageNumber: 3,
          description: 'Interface motor encoders, LiDAR, depth cameras, IMUs, and calibration rigs.',
          children: [
            { id: 'topic-rob-3-1', label: 'Actuators', type: 'topic' },
            { id: 'topic-rob-3-2', label: 'Encoders', type: 'topic' },
            { id: 'topic-rob-3-3', label: 'Cameras and distance sensors', type: 'topic' },
            { id: 'topic-rob-3-4', label: 'Sensor calibration', type: 'topic' },
            { id: 'topic-rob-3-5', label: 'Embedded interfaces', type: 'topic' }
          ]
        },
        {
          id: 'stage-rob-4',
          label: 'Robotics Software',
          type: 'stage',
          stageNumber: 4,
          description: 'Publish/subscribe topics, service actions, and simulation in ROS 2 / Gazebo.',
          children: [
            { id: 'topic-rob-4-1', label: 'ROS 2 fundamentals', type: 'topic' },
            { id: 'topic-rob-4-2', label: 'Nodes and topics', type: 'topic' },
            { id: 'topic-rob-4-3', label: 'Services and actions', type: 'topic' },
            { id: 'topic-rob-4-4', label: 'Robot simulation', type: 'topic' },
            { id: 'topic-rob-4-5', label: 'Sensor integration', type: 'topic' }
          ]
        },
        {
          id: 'stage-rob-5',
          label: 'Perception and Control',
          type: 'stage',
          stageNumber: 5,
          description: 'PID control loops, Kalman filter localization, SLAM mapping, and path planning.',
          children: [
            { id: 'topic-rob-5-1', label: 'Feedback control', type: 'topic' },
            { id: 'topic-rob-5-2', label: 'Localization', type: 'topic' },
            { id: 'topic-rob-5-3', label: 'Mapping', type: 'topic' },
            { id: 'topic-rob-5-4', label: 'Computer vision', type: 'topic' },
            { id: 'topic-rob-5-5', label: 'Path planning', type: 'topic' }
          ]
        },
        {
          id: 'stage-rob-6',
          label: 'Integration',
          type: 'stage',
          stageNumber: 6,
          description: 'Bridge physics simulation to physical hardware under real safety envelopes.',
          children: [
            { id: 'topic-rob-6-1', label: 'Simulation and testing', type: 'topic' },
            { id: 'topic-rob-6-2', label: 'Hardware debugging', type: 'topic' },
            { id: 'topic-rob-6-3', label: 'Safety constraints', type: 'topic' },
            { id: 'topic-rob-6-4', label: 'Real-world evaluation', type: 'topic' },
            { id: 'spec-rob-amr', label: 'Autonomous mobile robots', type: 'specialization', description: 'Differential drive, AGVs, obstacle avoidance, and fleet coordination.' },
            { id: 'spec-rob-manip', label: 'Manipulation', type: 'specialization', description: 'Robotic arms, trajectory generation, grasp planning, and force feedback.' },
            { id: 'spec-rob-cv', label: 'Computer vision', type: 'specialization', description: 'Point cloud processing, 3D object pose estimation, and visual odometry.' },
            { id: 'spec-rob-ind', label: 'Industrial robotics', type: 'specialization', description: 'PLC integration, ISO 10218 safety standards, and factory automation.' }
          ]
        }
      ]
    }
  },

  // 18. IoT Engineer
  {
    id: 'iot-engineer',
    title: 'IoT Engineer',
    description: 'Connect edge hardware devices to cloud pipelines via MQTT, telemetry protocols, and over-the-air firmware updates.',
    icon: 'Wifi',
    category: 'Hardware & Embedded',
    roadmap: {
      id: 'root-iot',
      label: 'IoT Engineer',
      type: 'root',
      description: 'Microcontroller electronics and networking to IoT cloud platforms and fleet management.',
      children: [
        {
          id: 'stage-iot-1',
          label: 'Programming and Hardware',
          type: 'stage',
          stageNumber: 1,
          description: 'C/C++ firmware basics, Python scripting, sensor reading, and circuit prototyping.',
          children: [
            { id: 'topic-iot-1-1', label: 'C or C++', type: 'topic' },
            { id: 'topic-iot-1-2', label: 'Python fundamentals', type: 'topic' },
            { id: 'topic-iot-1-3', label: 'Electronics basics', type: 'topic' },
            { id: 'topic-iot-1-4', label: 'Microcontrollers', type: 'topic' },
            { id: 'topic-iot-1-5', label: 'Sensors and actuators', type: 'topic' }
          ]
        },
        {
          id: 'stage-iot-2',
          label: 'Connectivity',
          type: 'stage',
          stageNumber: 2,
          description: 'Master wireless protocols, MQTT publish/subscribe brokers, and CoAP endpoints.',
          children: [
            { id: 'topic-iot-2-1', label: 'TCP/IP', type: 'topic' },
            { id: 'topic-iot-2-2', label: 'Wi-Fi and Bluetooth', type: 'topic' },
            { id: 'topic-iot-2-3', label: 'MQTT', type: 'topic' },
            { id: 'topic-iot-2-4', label: 'CoAP fundamentals', type: 'topic' },
            { id: 'topic-iot-2-5', label: 'Device communication', type: 'topic' }
          ]
        },
        {
          id: 'stage-iot-3',
          label: 'Embedded Development',
          type: 'stage',
          stageNumber: 3,
          description: 'Device drivers, ultra-low power sleep states, and local flash storage.',
          children: [
            { id: 'topic-iot-3-1', label: 'Firmware', type: 'topic' },
            { id: 'topic-iot-3-2', label: 'Device drivers', type: 'topic' },
            { id: 'topic-iot-3-3', label: 'Power management', type: 'topic' },
            { id: 'topic-iot-3-4', label: 'Device configuration', type: 'topic' },
            { id: 'topic-iot-3-5', label: 'Local data handling', type: 'topic' }
          ]
        },
        {
          id: 'stage-iot-4',
          label: 'IoT Platforms',
          type: 'stage',
          stageNumber: 4,
          description: 'Cloud device provisioning, telemetry streams, and time-series aggregation.',
          children: [
            { id: 'topic-iot-4-1', label: 'Device registration', type: 'topic' },
            { id: 'topic-iot-4-2', label: 'Cloud ingestion', type: 'topic' },
            { id: 'topic-iot-4-3', label: 'Messaging', type: 'topic' },
            { id: 'topic-iot-4-4', label: 'Time-series data', type: 'topic' },
            { id: 'topic-iot-4-5', label: 'Device management', type: 'topic' }
          ]
        },
        {
          id: 'stage-iot-5',
          label: 'Security and Reliability',
          type: 'stage',
          stageNumber: 5,
          description: 'Hardware identity chips, TLS encryption, secret vaults, and remote OTA flashes.',
          children: [
            { id: 'topic-iot-5-1', label: 'Device identity', type: 'topic' },
            { id: 'topic-iot-5-2', label: 'Secure communication', type: 'topic' },
            { id: 'topic-iot-5-3', label: 'Secrets and credentials', type: 'topic' },
            { id: 'topic-iot-5-4', label: 'OTA updates', type: 'topic' },
            { id: 'topic-iot-5-5', label: 'Monitoring', type: 'topic' }
          ]
        },
        {
          id: 'stage-iot-6',
          label: 'End-to-End Integration',
          type: 'stage',
          stageNumber: 6,
          description: 'Complete device-to-cloud telemetry pipelines, dashboard alerts, and testbeds.',
          children: [
            { id: 'topic-iot-6-1', label: 'Device-to-cloud pipeline', type: 'topic' },
            { id: 'topic-iot-6-2', label: 'Dashboards', type: 'topic' },
            { id: 'topic-iot-6-3', label: 'Alerting', type: 'topic' },
            { id: 'topic-iot-6-4', label: 'Failure handling', type: 'topic' },
            { id: 'topic-iot-6-5', label: 'Deployment testing', type: 'topic' },
            { id: 'spec-iot-iiot', label: 'Industrial IoT', type: 'specialization', description: 'OPC UA, Modbus, SCADA systems, and predictive equipment maintenance.' },
            { id: 'spec-iot-home', label: 'Smart home systems', type: 'specialization', description: 'Matter protocol, Thread mesh networks, and HomeKit/Zigbee integrations.' },
            { id: 'spec-iot-edge', label: 'Edge computing', type: 'specialization', description: 'Edge AI inference, TinyML on ARM Cortex-M, and edge filtering.' },
            { id: 'spec-iot-sec', label: 'IoT security', type: 'specialization', description: 'Secure boot, cryptographic co-processors, and hardware attack resistance.' }
          ]
        }
      ]
    }
  },

  // 19. AI Research Scientist
  {
    id: 'ai-research-scientist',
    title: 'AI Research Scientist',
    description: 'Pioneer novel machine learning algorithms, advance scientific literature, and conduct rigorous empirical experiments.',
    icon: 'Sparkles',
    category: 'AI & Data',
    roadmap: {
      id: 'root-ai-research',
      label: 'AI Research Scientist',
      type: 'root',
      description: 'Advanced mathematical foundations to empirical research methodologies and peer-reviewed publication.',
      children: [
        {
          id: 'stage-res-1',
          label: 'Mathematics and Programming',
          type: 'stage',
          stageNumber: 1,
          description: 'Vector calculus, matrix decompositions, probability theory, and convex optimization.',
          children: [
            { id: 'topic-res-1-1', label: 'Linear algebra', type: 'topic' },
            { id: 'topic-res-1-2', label: 'Calculus', type: 'topic' },
            { id: 'topic-res-1-3', label: 'Probability and statistics', type: 'topic' },
            { id: 'topic-res-1-4', label: 'Optimization', type: 'topic' },
            { id: 'topic-res-1-5', label: 'Python', type: 'topic' }
          ]
        },
        {
          id: 'stage-res-2',
          label: 'Research Foundations',
          type: 'stage',
          stageNumber: 2,
          description: 'Formulate hypotheses, critically read academic papers, and conduct ethical research.',
          children: [
            { id: 'topic-res-2-1', label: 'Scientific literature reading', type: 'topic' },
            { id: 'topic-res-2-2', label: 'Research questions', type: 'topic' },
            { id: 'topic-res-2-3', label: 'Experimental design', type: 'topic' },
            { id: 'topic-res-2-4', label: 'Reproducibility', type: 'topic' },
            { id: 'topic-res-2-5', label: 'Research ethics', type: 'topic' }
          ]
        },
        {
          id: 'stage-res-3',
          label: 'Machine Learning',
          type: 'stage',
          stageNumber: 3,
          description: 'Statistical learning theory, generalization bounds, neural architectures, and PyTorch.',
          children: [
            { id: 'topic-res-3-1', label: 'Statistical learning', type: 'topic' },
            { id: 'topic-res-3-2', label: 'Model evaluation', type: 'topic' },
            { id: 'topic-res-3-3', label: 'Generalization', type: 'topic' },
            { id: 'topic-res-3-4', label: 'Deep learning', type: 'topic' },
            { id: 'topic-res-3-5', label: 'PyTorch', type: 'topic' }
          ]
        },
        {
          id: 'stage-res-4',
          label: 'Research Specialization',
          type: 'stage',
          stageNumber: 4,
          description: 'Choose your core investigative scientific frontier.',
          children: [
            { id: 'spec-res-4-cv', label: 'Computer vision', type: 'specialization', description: 'Geometric 3D vision, diffusion models, and self-supervised visual representations.' },
            { id: 'spec-res-4-nlp', label: 'NLP and language models', type: 'specialization', description: 'Scaling laws, alignment, reasoning capabilities, and mechanistic interpretability.' },
            { id: 'spec-res-4-rl', label: 'Reinforcement learning', type: 'specialization', description: 'Offline RL, model-based planning, and multi-agent systems.' },
            { id: 'spec-res-4-gen', label: 'Generative modeling', type: 'specialization', description: 'Diffusion models, flow matching, variational inference, and score-based models.' },
            { id: 'spec-res-4-opt', label: 'Optimization and theory', type: 'specialization', description: 'Non-convex optimization dynamics, loss landscapes, and implicit regularization.' }
          ]
        },
        {
          id: 'stage-res-5',
          label: 'Experimental Research',
          type: 'stage',
          stageNumber: 5,
          description: 'Construct benchmark baselines, conduct ablation studies, and verify statistical significance.',
          children: [
            { id: 'topic-res-5-1', label: 'Baselines', type: 'topic' },
            { id: 'topic-res-5-2', label: 'Ablation studies', type: 'topic' },
            { id: 'topic-res-5-3', label: 'Evaluation metrics', type: 'topic' },
            { id: 'topic-res-5-4', label: 'Reproducible experiments', type: 'topic' },
            { id: 'topic-res-5-5', label: 'Error analysis', type: 'topic' }
          ]
        },
        {
          id: 'stage-res-6',
          label: 'Research Communication',
          type: 'stage',
          stageNumber: 6,
          description: 'Write peer-reviewed manuscripts, participate in review cycles, and release open-source artifacts.',
          children: [
            { id: 'topic-res-6-1', label: 'Paper reading and writing', type: 'topic' },
            { id: 'topic-res-6-2', label: 'Literature reviews', type: 'topic' },
            { id: 'topic-res-6-3', label: 'Peer review', type: 'topic' },
            { id: 'topic-res-6-4', label: 'Research presentations', type: 'topic' },
            { id: 'topic-res-6-5', label: 'Open-source research artifacts', type: 'topic' },
            { id: 'spec-res-academic', label: 'Advanced academic research, graduate study, or equivalent research experience', type: 'specialization', description: 'Independent research record and demonstrated experimental publications (PhD not universally mandatory).' }
          ]
        }
      ]
    }
  },

  // 20. Data Engineer
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    description: 'Construct distributed data ingestion pipelines, warehouse schemas, ETL orchestration, and streaming systems.',
    icon: 'Database',
    category: 'AI & Data',
    roadmap: {
      id: 'root-data-eng',
      label: 'Data Engineer',
      type: 'root',
      description: 'SQL database internals to distributed Spark processing, Kafka streaming, and modern data platforms.',
      children: [
        {
          id: 'stage-de-1',
          label: 'Programming Foundations',
          type: 'stage',
          stageNumber: 1,
          description: 'Master relational SQL syntax, Python algorithms, Git versioning, and Linux shells.',
          children: [
            { id: 'topic-de-1-1', label: 'SQL', type: 'topic' },
            { id: 'topic-de-1-2', label: 'Python', type: 'topic' },
            { id: 'topic-de-1-3', label: 'Data structures', type: 'topic' },
            { id: 'topic-de-1-4', label: 'Git', type: 'topic' },
            { id: 'topic-de-1-5', label: 'Linux and command line', type: 'topic' }
          ]
        },
        {
          id: 'stage-de-2',
          label: 'Database Systems',
          type: 'stage',
          stageNumber: 2,
          description: 'Relational schema modeling, index optimization, execution plans, and warehouse design.',
          children: [
            { id: 'topic-de-2-1', label: 'Relational modeling', type: 'topic' },
            { id: 'topic-de-2-2', label: 'PostgreSQL', type: 'topic' },
            { id: 'topic-de-2-3', label: 'Indexes and query plans', type: 'topic' },
            { id: 'topic-de-2-4', label: 'Transactions', type: 'topic' },
            { id: 'topic-de-2-5', label: 'Data warehouse fundamentals', type: 'topic' }
          ]
        },
        {
          id: 'stage-de-3',
          label: 'Data Pipelines',
          type: 'stage',
          stageNumber: 3,
          description: 'Build robust ETL and ELT ingestion pipelines with schema validation and schedulers.',
          children: [
            { id: 'topic-de-3-1', label: 'ETL and ELT', type: 'topic' },
            { id: 'topic-de-3-2', label: 'Batch processing', type: 'topic' },
            { id: 'topic-de-3-3', label: 'API ingestion', type: 'topic' },
            { id: 'topic-de-3-4', label: 'Data validation', type: 'topic' },
            { id: 'topic-de-3-5', label: 'Scheduling', type: 'topic' }
          ]
        },
        {
          id: 'stage-de-4',
          label: 'Orchestration and Warehousing',
          type: 'stage',
          stageNumber: 4,
          description: 'Orchestrate DAGs in Airflow and model dimensional star/snowflake schemas in BigQuery/Snowflake.',
          children: [
            { id: 'topic-de-4-1', label: 'Apache Airflow', type: 'topic' },
            { id: 'topic-de-4-2', label: 'Snowflake, BigQuery, or equivalent', type: 'topic' },
            { id: 'topic-de-4-3', label: 'Data modeling', type: 'topic' },
            { id: 'topic-de-4-4', label: 'Dimensional modeling', type: 'topic' },
            { id: 'topic-de-4-5', label: 'Data quality', type: 'topic' }
          ]
        },
        {
          id: 'stage-de-5',
          label: 'Distributed Processing',
          type: 'stage',
          stageNumber: 5,
          description: 'Scale computation with Apache Spark, partition datasets, and process event streams with Kafka.',
          children: [
            { id: 'topic-de-5-1', label: 'Apache Spark', type: 'topic' },
            { id: 'topic-de-5-2', label: 'Kafka fundamentals', type: 'topic' },
            { id: 'topic-de-5-3', label: 'Streaming concepts', type: 'topic' },
            { id: 'topic-de-5-4', label: 'Partitioning', type: 'topic' },
            { id: 'topic-de-5-5', label: 'Scalability', type: 'topic' }
          ]
        },
        {
          id: 'stage-de-6',
          label: 'Production Data Systems',
          type: 'stage',
          stageNumber: 6,
          description: 'Ensure idempotent pipeline runs, track data lineage, enforce governance, and optimize query costs.',
          children: [
            { id: 'topic-de-6-1', label: 'Pipeline monitoring', type: 'topic' },
            { id: 'topic-de-6-2', label: 'Retries and idempotency', type: 'topic' },
            { id: 'topic-de-6-3', label: 'Access control', type: 'topic' },
            { id: 'topic-de-6-4', label: 'Data lineage', type: 'topic' },
            { id: 'topic-de-6-5', label: 'Cost and performance optimization', type: 'topic' },
            { id: 'spec-de-realtime', label: 'Real-time data engineering', type: 'specialization', description: 'Apache Flink, Spark Structured Streaming, and low-latency feature stores.' },
            { id: 'spec-de-analytics', label: 'Analytics engineering', type: 'specialization', description: 'dbt (data build tool), semantic layers, and automated documentation.' },
            { id: 'spec-de-platform', label: 'Data platform engineering', type: 'specialization', description: 'Lakehouses (Delta Lake, Apache Iceberg), and data mesh architectures.' },
            { id: 'spec-de-cloud', label: 'Cloud data infrastructure', type: 'specialization', description: 'Serverless warehousing, IAM roles, and storage lifecycle management.' }
          ]
        }
      ]
    }
  }
];

export function getAllCareers(): Career[] {
  return CAREER_ROADMAPS;
}

export function getCareerById(id: string): Career | undefined {
  return CAREER_ROADMAPS.find(career => career.id === id);
}

export function searchCareers(query: string): Career[] {
  if (!query || query.trim() === '') return CAREER_ROADMAPS;
  const q = query.toLowerCase().trim();
  return CAREER_ROADMAPS.filter(career => 
    career.title.toLowerCase().includes(q) ||
    career.description.toLowerCase().includes(q) ||
    career.category.toLowerCase().includes(q)
  );
}
