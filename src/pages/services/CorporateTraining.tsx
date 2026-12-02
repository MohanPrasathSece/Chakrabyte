import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Building2,
  CheckCircle,
  Clock,
  Cloud,
  Database,
  FileCheck,
  Layers,
  Lock,
  Mail,
  Network,
  Server,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wifi,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PageBanner from "@/components/PageBanner";
import StickyFooterAndActions from "@/components/StickyFooterAndActions";
import corporateTrainingImg from "@/assets/corporate-training.jpg";

const CorporateTraining = () => {
  const [activeTrack, setActiveTrack] = useState("cyber-awareness");

  const programHighlights = [
    "Offline & hybrid practitioner-led awareness programs",
    "Short, easy-to-absorb sessions (60–90 mins) or 4–6 hr deep-dives",
    "Interactive, scenario-based learning with live simulations",
    "Safe AI usage, phishing defense, data protection & remote hygiene",
    "Tailored for both technical & non-technical teams across departments",
    "Customizable modules mapped to your real stack & risk profile",
  ];

  const keyChallenges = [
    {
      number: "01",
      title: "AI Has Raised the Bar",
      description:
        "Phishing emails are now AI-generated, grammatically perfect, and hyper-personalized at massive scale—while employees risk leaking proprietary data into public AI tools.",
      icon: Bot,
      featured: true,
    },
    {
      number: "02",
      title: "Human Error Remains #1",
      description:
        "90% of security breaches trace back to day-to-day human mistakes—clicking deceptive links, weak password hygiene, or misconfigured file sharing.",
      icon: AlertTriangle,
      featured: false,
    },
    {
      number: "03",
      title: "Remote & Hybrid Exposure",
      description:
        "Distributed teams on home Wi-Fi, BYOD devices, and unvetted cloud apps create an expanding attack surface beyond the traditional office perimeter.",
      icon: Wifi,
      featured: false,
    },
    {
      number: "04",
      title: "Cloud Blind Spots & Cost Drift",
      description:
        "Surface-level AWS & Azure usage leads to over-permissive IAM roles, exposed S3/Blob storage, cross-cloud confusion, and runaway infrastructure bills.",
      icon: Cloud,
      featured: false,
    },
  ];

  const aiFocusPillars = [
    {
      title: "Preventing Proprietary & Client Data Leaks",
      description:
        "Clear, practical guardrails on what employees can and cannot paste into public GenAI tools—protecting source code, client PII, and internal IP.",
    },
    {
      title: "Spotting AI-Generated Phishing & Deepfakes",
      description:
        "Hands-on examples of hyper-personalized AI phishing emails, voice cloning (vishing), and deepfake impersonation fraud targeting finance and leadership.",
    },
    {
      title: "Prompt Injection & Shadow AI Risks",
      description:
        "Understanding how malicious prompts, unapproved browser extensions, and shadow AI tools bypass traditional controls and introduce hidden exposure.",
    },
    {
      title: "Safe AI Adoption in Daily Workflows",
      description:
        "Role-specific secure decision-making so technical and non-technical staff can use approved AI tools productively without compromising compliance.",
    },
  ];

  const cyberAwarenessModules = [
    {
      num: "01",
      title: "Why Cybersecurity Matters",
      description: "Global threat landscape, real-world breach incidents, and the business cost of inaction.",
      icon: Shield,
    },
    {
      num: "02",
      title: "Phishing & Social Engineering",
      description: "Email, vishing, smishing, whaling, and AI-crafted social engineering lures with live examples.",
      icon: Mail,
    },
    {
      num: "03",
      title: "AI Risks, Safe AI Usage & Data Exposure",
      description: "How AI tools leak proprietary data, prompt injection, deepfake fraud, and safe day-to-day GenAI habits.",
      icon: Bot,
      highlighted: true,
    },
    {
      num: "04",
      title: "Data Privacy & Classification",
      description: "Public-to-Restricted data classification framework, safe sharing rules, and practical workplace scenarios.",
      icon: Lock,
    },
    {
      num: "05",
      title: "Passwords & Access Security",
      description: "Credential hygiene, MFA best practices, passphrases, and privileged account controls.",
      icon: Users,
    },
    {
      num: "06",
      title: "Safe Devices, Remote Work & Wi-Fi",
      description: "BYOD security, remote work hygiene, public Wi-Fi traps, and corporate VPN best practices.",
      icon: Wifi,
    },
    {
      num: "07",
      title: "Incident Recognition & Response",
      description: "5-step immediate response playbook—what to do first, who to alert, and how to report fast.",
      icon: AlertTriangle,
    },
  ];

  const cloudModules = [
    {
      num: "01",
      title: "Identity & Access Management",
      aws: "IAM",
      azure: "Entra ID",
      description: "Users, roles, least-privilege policies, MFA, RBAC, service accounts & federation.",
      icon: Lock,
    },
    {
      num: "02",
      title: "Compute — Virtual Machines",
      aws: "EC2",
      azure: "Azure VMs",
      description: "Instance types, auto-scaling, scale sets, load balancers, snapshots & pricing models.",
      icon: Server,
    },
    {
      num: "03",
      title: "Storage & Databases",
      aws: "S3 / RDS",
      azure: "Blob / SQL DB",
      description: "Object storage security, versioning, lifecycle tiers, managed relational & NoSQL databases.",
      icon: Database,
    },
    {
      num: "04",
      title: "Networking & Connectivity",
      aws: "VPC",
      azure: "VNet",
      description: "Subnets, security groups, NSGs/NACLs, peering, VPN gateways, DNS & CDN.",
      icon: Network,
    },
    {
      num: "05",
      title: "Monitoring, Logging & Cost",
      aws: "CloudWatch",
      azure: "Azure Monitor",
      description: "Metrics, alarms, CloudTrail/Activity logs, cost explorer, budgets, reserved & spot instances.",
      icon: Activity,
    },
    {
      num: "06",
      title: "Cloud Security & IaC Automation",
      aws: "AWS Security",
      azure: "Azure Security",
      description: "Terraform basics, CloudFormation vs ARM templates, and CI/CD pipeline security.",
      icon: Shield,
    },
  ];

  const cloudSkillComparison = [
    { aws: "IAM users, groups, roles, policies & STS", azure: "Entra ID (AAD), RBAC & Managed Identities" },
    { aws: "EC2 instance types, AMIs & Auto Scaling Groups", azure: "Azure VMs, Scale Sets, VM sizes & pricing" },
    { aws: "S3 buckets, versioning, lifecycle & Glacier", azure: "Blob Storage, File Share & lifecycle tiers" },
    { aws: "RDS (MySQL/Postgres) & DynamoDB basics", azure: "Azure SQL DB, Cosmos DB & SQL Managed Instance" },
    { aws: "VPC, subnets, security groups, NACLs & IGW", azure: "VNet, NSGs, subnets, peering & VPN Gateway" },
    { aws: "Route 53, CloudFront CDN, ELB & ALB", azure: "Azure DNS, CDN, Load Balancer & Application GW" },
    { aws: "CloudWatch metrics, alarms & CloudTrail logs", azure: "Azure Monitor, Log Analytics & Activity Logs" },
    { aws: "Cost Explorer, Budgets & Savings Plans", azure: "Cost Management, Advisor & Reserved Instances" },
    { aws: "CodePipeline, CodeBuild & CodeDeploy overview", azure: "Azure Pipelines & GitHub Actions on Azure" },
  ];

  const engagementModels = [
    {
      title: "Modular Awareness Sessions",
      duration: "60–90 Mins",
      tag: "Low-Fatigue Format",
      description:
        "Short, high-retention offline or hybrid sessions tailored for technical and non-technical departments without disrupting daily work.",
    },
    {
      title: "Full-Day Immersive Program",
      duration: "4–6 Hours",
      tag: "Recommended",
      description:
        "Complete 7-module Cyber Awareness & Safe AI workshop or 6-hour AWS + Azure Dual-Platform Cloud Bootcamp at your office.",
    },
    {
      title: "Half-Day / Platform Sprint",
      duration: "2–3 Hours",
      tag: "Focused Sprint",
      description:
        "Core security awareness modules for leadership/teams, or an intensive AWS-only or Azure-only engineering sprint.",
    },
    {
      title: "Custom Topic Deep-Dive & Refreshers",
      duration: "1–2 Hours",
      tag: "Customizable",
      description:
        "Targeted sessions on Safe AI Usage, Cloud Security, Cost Optimization, or Quarterly Threat Refreshers for sustained readiness.",
    },
  ];

  const onboardingSteps = [
    {
      step: "01",
      title: "Discovery Call",
      description: "30-minute consultation to understand team structure, risk profile, or current AWS/Azure usage.",
    },
    {
      step: "02",
      title: "Custom Session Design",
      description: "Workshop to tailor modules, real-world scenarios, AI guardrails, and cloud labs to your stack.",
    },
    {
      step: "03",
      title: "Setup & Preparation",
      description: "Sandbox AWS & Azure accounts or printed awareness checklists and live phishing/AI simulations ready.",
    },
    {
      step: "04",
      title: "Live Practitioner Delivery",
      description: "Interactive, scenario-based sessions led by active cybersecurity practitioners and certified architects.",
    },
    {
      step: "05",
      title: "Outcomes & 30-Day Follow-Up",
      description: "Executive summary report, completion certificates, certification/lab roadmap, and 30-day check-in.",
    },
  ];

  const differentiators = [
    {
      title: "Active Practitioners, Not Slide-Readers",
      description:
        "Facilitated by working cybersecurity professionals and AWS Solutions Architect / AZ-104 certified engineers.",
      icon: Users,
    },
    {
      title: "AI-First Modern Threat Coverage",
      description:
        "Quarterly updated scenarios covering GenAI data leaks, prompt injection, deepfake fraud, and AI-crafted phishing.",
      icon: Bot,
    },
    {
      title: "Low-Fatigue & Behaviour-Focused",
      description:
        "Practical day-to-day secure decision-making over heavy jargon—creating a lasting security-aware culture.",
      icon: Sparkles,
    },
    {
      title: "100% Hands-On & Simulation-Driven",
      description:
        "Live phishing simulations, data classification games, and simultaneous AWS Console + Azure Portal labs.",
      icon: Layers,
    },
    {
      title: "Customised to Your Stack & Departments",
      description:
        "Modules adapted for HR, Finance, Operations, Leadership, and Cloud Engineering based on real tools you use.",
      icon: Target,
    },
    {
      title: "Executive Report & Action Plans",
      description:
        "Post-session executive risk summary, individual takeaway checklists, lab challenges, and completion certificates.",
      icon: FileCheck,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <PageBanner
        title="Corporate Cybersecurity & Cloud Training"
        subtitle="Practical, practitioner-led programs empowering your workforce—from AI-era cyber awareness to dual-platform AWS & Azure mastery"
        icon={Building2}
      />

      {/* Overview & Program Highlights */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 mb-8 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <Badge className="mb-4 bg-purple-100 text-purple-800 hover:bg-purple-100 border border-purple-200 px-3 py-1">
                Cyber Awareness • Safe AI Usage • AWS & Azure Cloud
              </Badge>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-5 text-gray-900">
                Build a Security-Aware Culture &{" "}
                <span className="text-primary">Cloud-Ready Workforce</span>
              </h2>
              <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                Technology alone cannot secure your organization—your people can. Our corporate training programs use a practical, lightweight, and engaging approach built around real-world scenarios and day-to-day secure decision-making rather than heavy theory.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Whether you need low-fatigue cybersecurity &amp; safe AI awareness across all departments or hands-on dual-platform AWS &amp; Azure upskilling for engineering teams, every module is tailored to your organization.
              </p>

              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {programHighlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-white hover:bg-primary/90 font-semibold px-8 h-12 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02]"
                >
                  <Link to="/contact">Request Custom Proposal</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    document.getElementById("training-tracks")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="border-purple-200 text-primary hover:bg-purple-50 font-semibold px-6 h-12 rounded-xl"
                >
                  Explore Curriculum
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-purple-100">
                <img
                  src={corporateTrainingImg}
                  alt="ChakraByte Corporate Cybersecurity and Cloud Training Session"
                  className="w-full h-80 md:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/75 via-purple-900/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-purple-200 font-semibold mb-1">
                    Designed for Technical &amp; Non-Technical Teams
                  </p>
                  <p className="text-base md:text-lg font-semibold leading-snug">
                    Interactive, low-fatigue sessions that turn everyday decisions into your strongest defense.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">60–90m</div>
                  <div className="text-xs text-gray-600 mt-1">Modular Sessions</div>
                </div>
                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">4–6 Hrs</div>
                  <div className="text-xs text-gray-600 mt-1">Immersive Workshops</div>
                </div>
                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-xs text-gray-600 mt-1">Scenario &amp; Lab Driven</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Teams Become Targets / The Challenge */}
      <section className="py-16 md:py-20 bg-light-section border-y border-purple-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              The Modern Enterprise Challenge
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-900">
              Why Teams Become the Easiest Attack Target
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From AI-powered social engineering to cloud misconfigurations, modern risks require practical readiness at every level of the organization.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {keyChallenges.map((challenge) => {
              const Icon = challenge.icon;
              return (
                <div
                  key={challenge.number}
                  className={`p-7 rounded-2xl border transition-all duration-300 ${
                    challenge.featured
                      ? "bg-gradient-to-br from-purple-900 to-purple-800 text-white border-purple-700 shadow-xl"
                      : "bg-white text-gray-900 border-purple-100 shadow-sm hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        challenge.featured ? "bg-white/15 text-purple-200" : "bg-purple-100 text-primary"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-sm font-bold tracking-wider ${
                        challenge.featured ? "text-purple-200" : "text-purple-500"
                      }`}
                    >
                      {challenge.number}
                    </span>
                  </div>
                  <h3
                    className={`font-heading text-xl font-bold mb-2 ${
                      challenge.featured ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {challenge.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      challenge.featured ? "text-purple-100" : "text-gray-600"
                    }`}
                  >
                    {challenge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Cybersecurity Awareness Spotlight */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="rounded-3xl bg-gradient-to-br from-purple-950 via-purple-900 to-purple-800 text-white p-8 md:p-12 shadow-2xl border border-purple-700/60 relative overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-10 items-center relative z-10">
              <div className="lg:col-span-2 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-purple-100">
                  <Bot className="w-4 h-4 text-purple-200" />
                  <span>Priority Focus: AI-Era Cyber Awareness</span>
                </div>
                <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
                  Safe AI Usage &amp; AI Threat Defense
                </h2>
                <p className="text-purple-100 leading-relaxed text-sm md:text-base">
                  Generative AI has transformed both workplace productivity and attacker sophistication. We equip your teams to embrace AI safely—without exposing client data, falling for deepfake impersonation, or triggering shadow AI risks.
                </p>
                <Button
                  asChild
                  className="bg-white text-purple-900 hover:bg-purple-50 font-semibold rounded-xl h-11 px-6"
                >
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    Book an AI Safety Deep-Dive
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>

              <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
                {aiFocusPillars.map((pillar, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 hover:bg-white/15 transition-colors"
                  >
                    <h3 className="font-heading font-semibold text-base text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs md:text-sm text-purple-100/90 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Corporate Training Tracks (Interactive Tabs) */}
      <section id="training-tracks" className="py-16 md:py-20 bg-light-section border-y border-purple-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Customizable Corporate Programs
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-900">
              Our Two Core Training Tracks
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select a program track below to explore module agendas, session formats, hands-on topics, and measurable outcomes for teams and employers.
            </p>
          </div>

          <Tabs value={activeTrack} onValueChange={setActiveTrack} className="w-full">
            <div className="flex justify-center mb-10">
              <TabsList className="grid w-full max-w-2xl grid-cols-1 sm:grid-cols-2 h-auto p-1.5 bg-purple-100/80 rounded-2xl border border-purple-200 gap-1.5">
                <TabsTrigger
                  value="cyber-awareness"
                  className="py-3 px-5 rounded-xl text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>Cyber Awareness &amp; Safe AI</span>
                </TabsTrigger>
                <TabsTrigger
                  value="cloud-mastery"
                  className="py-3 px-5 rounded-xl text-sm font-semibold data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Cloud className="w-4 h-4" />
                  <span>Cloud Mastery (AWS &amp; Azure)</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Track 1: Cyber Awareness & Digital Security */}
            <TabsContent value="cyber-awareness" className="space-y-12 mt-0">
              {/* Program Header Bar */}
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-purple-200/70 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge className="bg-purple-100 text-primary border border-purple-200 hover:bg-purple-100">
                        All Employees (Tech &amp; Non-Tech)
                      </Badge>
                      <Badge variant="outline" className="border-purple-200 text-gray-700">
                        Offline / Hybrid
                      </Badge>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-gray-900">
                      Cyber Awareness &amp; Digital Security Training
                    </h3>
                    <p className="text-gray-600 mt-2 max-w-2xl text-sm md:text-base">
                      Focuses on behaviour change and practical day-to-day habits—through 60–90 minute low-fatigue modules or a 4–6 hour immersive offline workshop with live phishing &amp; AI simulations.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-shrink-0">
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100">
                      <div className="text-lg font-bold text-primary">7</div>
                      <div className="text-xs text-gray-600">Core Modules</div>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100">
                      <div className="text-lg font-bold text-primary">60–90m</div>
                      <div className="text-xs text-gray-600">Or 4–6 Hrs</div>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100 col-span-2 sm:col-span-1">
                      <div className="text-lg font-bold text-primary">Live Labs</div>
                      <div className="text-xs text-gray-600">&amp; Quizzes</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 7 Modules Grid */}
              <div>
                <h4 className="font-heading text-2xl font-bold text-gray-900 mb-6 text-center">
                  7 Customizable Awareness Modules
                </h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cyberAwarenessModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                      <div
                        key={mod.num}
                        className={`rounded-2xl p-6 border transition-all duration-300 ${
                          mod.highlighted
                            ? "bg-purple-50/90 border-primary/40 shadow-md ring-1 ring-primary/20"
                            : "bg-white border-purple-100 shadow-sm hover:shadow-md"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                              mod.highlighted
                                ? "bg-primary text-white"
                                : "bg-purple-100 text-primary"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex items-center gap-2">
                            {mod.highlighted && (
                              <Badge className="bg-primary text-white text-[11px] hover:bg-primary">
                                AI Focus
                              </Badge>
                            )}
                            <span className="text-sm font-bold text-purple-500">{mod.num}</span>
                          </div>
                        </div>
                        <h5 className="font-heading text-lg font-bold text-gray-900 mb-2">
                          {mod.title}
                        </h5>
                        <p className="text-sm text-gray-600 leading-relaxed">{mod.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Value Delivered: Employees vs Employer */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-7 border border-purple-100 shadow-sm">
                  <h4 className="font-heading text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    What Employees Walk Away With
                  </h4>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Spot phishing, deepfakes, and AI-driven lures faster</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Understand exactly what data can and cannot be shared</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Use GenAI tools safely without exposing client or proprietary IP</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Respond confidently to security incidents with a 5-step checklist</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Build practical, low-fatigue daily security habits that stick</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-7 border border-purple-100 shadow-sm">
                  <h4 className="font-heading text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    Value Delivered for Your Organization
                  </h4>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Measurably reduced human-error and social engineering risk</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Fulfilled security awareness &amp; compliance training obligations</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Teams aligned to internal data classification and AI usage policies</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Executive risk summary report &amp; individual completion certificates</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Structured 30-day post-session follow-up for lasting retention</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>

            {/* Track 2: Cloud Mastery & Infrastructure Training */}
            <TabsContent value="cloud-mastery" className="space-y-12 mt-0">
              {/* Program Header Bar */}
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-purple-200/70 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge className="bg-purple-100 text-primary border border-purple-200 hover:bg-purple-100">
                        Cloud &amp; DevOps Teams (Batch 10–25)
                      </Badge>
                      <Badge variant="outline" className="border-purple-200 text-gray-700">
                        AWS + Microsoft Azure
                      </Badge>
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-gray-900">
                      Cloud Mastery &amp; Infrastructure Training
                    </h3>
                    <p className="text-gray-600 mt-2 max-w-2xl text-sm md:text-base">
                      Hands-on AWS &amp; Azure dual-platform deep-dive for junior and mid-level cloud teams—taught live in both consoles side-by-side by AWS/Azure-certified architects.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-shrink-0">
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100">
                      <div className="text-lg font-bold text-primary">6 Hrs</div>
                      <div className="text-xs text-gray-600">Dual Bootcamp</div>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100">
                      <div className="text-lg font-bold text-primary">6</div>
                      <div className="text-xs text-gray-600">Core Modules</div>
                    </div>
                    <div className="bg-purple-50 rounded-xl px-4 py-3 text-center border border-purple-100 col-span-2 sm:col-span-1">
                      <div className="text-lg font-bold text-primary">Live Labs</div>
                      <div className="text-xs text-gray-600">Sandbox Accounts</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 6 Dual-Platform Modules */}
              <div>
                <h4 className="font-heading text-2xl font-bold text-gray-900 mb-6 text-center">
                  AWS &amp; Azure Modules Side-by-Side
                </h4>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cloudModules.map((mod) => {
                    const Icon = mod.icon;
                    return (
                      <div
                        key={mod.num}
                        className="bg-white rounded-2xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-all"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-xl bg-purple-100 text-primary flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-bold text-purple-500">{mod.num}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900">
                            {mod.aws}
                          </span>
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-900">
                            {mod.azure}
                          </span>
                        </div>
                        <h5 className="font-heading text-lg font-bold text-gray-900 mb-2">
                          {mod.title}
                        </h5>
                        <p className="text-sm text-gray-600 leading-relaxed">{mod.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Side-by-Side Skills Mapping Table */}
              <div className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-purple-100 bg-purple-50/50">
                  <h4 className="font-heading text-xl font-bold text-gray-900">
                    Concrete Skills Mapped Side-by-Side (Customizable)
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Every concept is demonstrated live in AWS Console and Azure Portal simultaneously.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-purple-100 text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-6 bg-amber-50/70 text-amber-950 font-semibold w-1/2">
                          Amazon Web Services (AWS)
                        </th>
                        <th className="py-3.5 px-6 bg-blue-50/70 text-blue-950 font-semibold w-1/2">
                          Microsoft Azure
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-100 text-sm text-gray-700">
                      {cloudSkillComparison.map((row, idx) => (
                        <tr key={idx} className="hover:bg-purple-50/30 transition-colors">
                          <td className="py-3 px-6">
                            <span className="inline-flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                              <span>{row.aws}</span>
                            </span>
                          </td>
                          <td className="py-3 px-6">
                            <span className="inline-flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                              <span>{row.azure}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Cloud Value Delivered */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-7 border border-purple-100 shadow-sm">
                  <h4 className="font-heading text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Outcomes for Cloud Engineers
                  </h4>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Confidently deploy &amp; manage EC2, Azure VMs &amp; containers</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Design least-privilege IAM policies and Entra ID RBAC</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Architect resilient VPC / VNet topologies with proper segmentation</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Navigate CloudWatch &amp; Azure Monitor dashboards fluently</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Receive certification prep roadmap &amp; 30-day lab challenge list</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-7 border border-purple-100 shadow-sm">
                  <h4 className="font-heading text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Outcomes for Employers
                  </h4>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Reduced cloud misconfigurations and security incidents</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Faster project onboarding across both AWS and Azure stacks</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Engineering teams aligned to cost-optimization best practices</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Engineers capable of cross-platform cloud deployments</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Executive post-session progress &amp; readiness report</span>
                    </li>
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Flexible Engagement Models */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Flexible Delivery
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-4 text-gray-900">
              Engagement Models Built Around Your Schedule
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose short, low-fatigue modular sessions for company-wide awareness or immersive full-day bootcamps at your office or online.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagementModels.map((model, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between p-6 rounded-2xl border border-purple-100 bg-purple-50/40 hover:bg-purple-50/80 hover:border-purple-300 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border border-primary/20">
                      {model.tag}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-600">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                      {model.duration}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-gray-900 mb-2">
                    {model.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{model.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Onboarding & Differentiators */}
      <section className="py-16 md:py-20 bg-light-section border-t border-purple-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Onboarding Process */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Simple Onboarding
              </span>
              <h2 className="font-heading text-3xl font-bold mt-2 mb-6 text-gray-900">
                How We Deliver Your Training
              </h2>
              <div className="space-y-4">
                {onboardingSteps.map((item) => (
                  <div
                    key={item.step}
                    className="flex gap-4 p-5 bg-white rounded-xl border border-purple-100 shadow-sm"
                  >
                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why ChakraByte */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                Why ChakraByte
              </span>
              <h2 className="font-heading text-3xl font-bold mt-2 mb-6 text-gray-900">
                Real Scenarios. Measurable Impact.
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {differentiators.map((diff, idx) => {
                  const Icon = diff.icon;
                  return (
                    <div
                      key={idx}
                      className="p-5 bg-white rounded-xl border border-purple-100 shadow-sm flex flex-col"
                    >
                      <div className="w-10 h-10 bg-purple-100 text-primary rounded-lg flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading font-semibold text-gray-900 text-base mb-1.5">
                        {diff.title}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                        {diff.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-purple-100 mb-5">
            <BookOpen className="w-4 h-4" />
            <span>Customised Modules for Every Team</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Build a Security-First &amp; Cloud-Ready Team?
          </h2>
          <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto font-light">
            Schedule a 30-minute discovery call to tailor an AI-focused Cybersecurity Awareness Program or Dual-Platform AWS &amp; Azure Bootcamp for your employees.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-primary hover:bg-white/90 font-bold px-10 h-14 rounded-xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 !bg-none border-none"
          >
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>

      <StickyFooterAndActions />
    </div>
  );
};

export default CorporateTraining;
