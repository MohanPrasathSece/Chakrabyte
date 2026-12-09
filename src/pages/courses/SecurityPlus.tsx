import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Award,
  Users,
  CheckCircle,
  ChevronRight,
  Shield,
  Target,
  Briefcase,
  FileText,
  Bot,
} from "lucide-react";
import courseImage from "@/assets/course/Security+.png";
import StickyFooterAndActions from "@/components/StickyFooterAndActions";

const SecurityPlus = () => {
  const skills = [
    "Apply layered security controls, Zero Trust principles, access management, and cryptographic technologies.",
    "Identify threat actors, attack techniques, vulnerabilities, and indicators of malicious activity, including AI-related risks.",
    "Protect cloud, hybrid, on-premises, and connected environments while supporting resilience and business continuity.",
    "Use monitoring, vulnerability management, security tools, automation, and operational security practices to defend modern environments.",
    "Manage authentication, authorization, federation, multifactor authentication, and secure access controls.",
    "Detect, respond to, and investigate security incidents using logs, alerts, and security data.",
    "Apply security policies, risk management practices, compliance requirements, audit concepts, and security awareness programs.",
  ];

  const modules = [
    {
      title: "General Security Concepts",
      weight: "16%",
      topics: [
        "Compare and contrast layered security controls to protect systems and data",
        "Change management processes: planning, testing, approvals, and documentation",
        "Cryptographic solutions: encryption, certificates, hashing, digital signatures, and key management",
      ],
    },
    {
      title: "Threats, Vulnerabilities, and Attacks",
      weight: "24%",
      hasAiFocus: true,
      topics: [
        "Common threat actors, motivations, and why organizations are targeted",
        "Threat vectors and attack surfaces across users, apps, networks, cloud, and supply chains",
        "Indicators of malicious activity: malware, social engineering, and credential attacks",
        "Evaluating common vulnerabilities, associated risks, and mitigation priorities",
        "Security risks associated with artificial intelligence (AI): AI systems, models, prompts, privacy, and data exposure",
      ],
    },
    {
      title: "Security Architecture",
      weight: "19%",
      topics: [
        "Security implications across cloud, hybrid, on-premises, and operational technology (OT) environments",
        "Enterprise infrastructure security principles: secure design, access controls, segmentation, and connectivity",
        "Data protection concepts throughout the sensitive information lifecycle",
        "Resilience and recovery: backups, redundancy, recovery planning, and testing",
      ],
    },
    {
      title: "Security Operations",
      weight: "27%",
      hasAiFocus: true,
      topics: [
        "Securing computing resources: endpoints, networks, applications, and data",
        "Asset management practices for hardware, software, and data lifecycles",
        "Vulnerability indicators and remediation/validation strategies",
        "Security monitoring and alerting using logs, alerts, dashboards, and security tools",
        "Identity and access controls: authentication, authorization, federation, and PAM",
        "Automation and orchestration in SecOps: integrations and AI-assisted workflows",
        "Incident response lifecycle: preparation, detection, containment, recovery, and lessons learned",
        "Using security data sources and evidence to support investigations",
      ],
    },
    {
      title: "Security Program Management and Oversight",
      weight: "14%",
      topics: [
        "Effective security governance: policies, standards, procedures, and security guidance",
        "Security risk management processes: assessing, communicating, and managing organizational risk",
        "Third-party risk management: evaluating and monitoring vendor and partner risks",
        "Security compliance, legal, regulatory, and privacy requirements",
        "Audits, reviews, testing, and security assessments",
        "Promoting organizational security awareness and education practices",
      ],
    },
  ];

  const careerRoles = [
    {
      role: "Network Administrator",
      description:
        "Focuses on day-to-day management and maintenance of existing networks, ensuring optimal performance, security, and availability.",
    },
    {
      role: "Systems Analyst",
      description:
        "Works with physical and enterprise computer networks, enabling strong employability across diverse organizations.",
    },
    {
      role: "Cybersecurity Analyst / Engineer",
      description:
        "Plans, implements, upgrades, and monitors security measures; assesses vulnerabilities and implements risk mitigation strategies to safeguard digital assets.",
    },
    {
      role: "Penetration Tester",
      description:
        "Simulates cyberattacks on systems, networks, and applications to uncover vulnerabilities and recommend security improvements.",
    },
    {
      role: "Data Analyst",
      description:
        "Works closely with organizational data to surface security and operational insights that support stronger business decisions.",
    },
    {
      role: "IT Manager",
      description:
        "Oversees technology infrastructure, ensuring systems, networks, and data remain secure while leading IT staff and technology strategy.",
    },
  ];

  const examDetails = [
    { label: "Exam Version", value: "V8 (New Version)" },
    { label: "Exam Series Code", value: "SY0-801" },
    { label: "Launch Date", value: "November 17, 2026" },
    { label: "Questions", value: "Max 90 (MCQ & Performance-Based)" },
    { label: "Duration", value: "90 minutes" },
    { label: "Passing Score", value: "750 (scale of 100–900)" },
    { label: "Language", value: "English" },
    { label: "Recommended Exp.", value: "2 years security administration" },
    { label: "Accreditation", value: "ISO 17024 (ANAB)" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-gradient-to-br from-primary via-primary/90 to-accent text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/20">
                  <Shield className="w-4 h-4" />
                  <span className="text-sm font-medium">CompTIA Security+ V8</span>
                </div>
                <Badge className="bg-white text-primary hover:bg-white font-semibold px-3 py-1 rounded-full">
                  SY0-801
                </Badge>
              </div>

              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 animate-float">
                Security+ (V8)
              </h1>

              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                CompTIA Security+ is a globally recognized cybersecurity certification that validates the practical, hands-on skills employers value—identifying and responding to threats (including AI-related risks), protecting cloud and hybrid systems, and performing core security functions.
              </p>

              <div className="flex flex-wrap gap-6 text-white/85 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">8 Weeks</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">1200+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span className="font-medium">ISO 17024 Accredited</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-purple-600 text-white hover:bg-purple-700 font-semibold px-8 h-12 shadow-lg rounded-full">
                  <Link to="/contact?course=security-plus" className="flex items-center gap-2">
                    <span className="text-white">Enroll Now</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-purple-600 font-bold px-8 h-12 rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
                  <Link to="/contact" className="flex items-center gap-2">
                    Download Syllabus
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <img
                src={courseImage}
                alt="CompTIA Security+ V8 (SY0-801) Course"
                className="w-full h-auto rounded-2xl shadow-2xl border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overview: Skills & Exam Details */}
      <section className="py-16 bg-light-section/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                Course Overview &amp; SY0-801 Exam Details
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Updated for the Security+ V8 (SY0-801) blueprint, this program builds job-ready proficiency across Zero Trust architecture, AI-related security risks, security operations automation, cloud/hybrid defense, and governance.
              </p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3 bg-card rounded-2xl p-7 border shadow-sm">
                <h3 className="text-xl font-semibold mb-5 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Skills You&apos;ll Learn
                </h3>
                <ul className="space-y-3.5">
                  {skills.map((skill, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-2 bg-card rounded-2xl p-7 border shadow-sm">
                <h3 className="text-xl font-semibold mb-5 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Exam Details (SY0-801)
                </h3>
                <div className="divide-y divide-border">
                  {examDetails.map((detail) => (
                    <div key={detail.label} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <span className="text-muted-foreground">{detail.label}</span>
                      <span className="font-semibold text-right text-foreground">{detail.value}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-4 pt-3 border-t">
                  Estimated retirement: ~3 years after November 17, 2026 launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Objectives / Course Modules */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">
                Security+ (V8) Exam Objectives &amp; Modules
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Structured directly around the 5 weighted domains of the CompTIA Security+ V8 (SY0-801) certification exam
              </p>
            </div>

            <div className="space-y-6">
              {modules.map((module, index) => (
                <div key={index} className="bg-card rounded-2xl p-6 border hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <h3 className="text-xl font-semibold">{module.title}</h3>
                        <div className="flex items-center gap-2">
                          {module.hasAiFocus && (
                            <Badge variant="outline" className="border-purple-300 text-primary bg-purple-50 gap-1">
                              <Bot className="w-3.5 h-3.5" />
                              Includes AI Security
                            </Badge>
                          )}
                          <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border border-primary/20 font-semibold">
                            Exam Weight: {module.weight}
                          </Badge>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-3">
                        {module.topics.map((topic, topicIndex) => (
                          <div key={topicIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Path */}
      <section className="py-16 bg-light-section/50 border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-primary text-xs font-semibold mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Career Path</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-3">
                Explore Your Career Path with Security+
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Move from IT entry points into high-demand security roles and long-term cybersecurity leadership
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerRoles.map((item) => (
                <div key={item.role} className="bg-card rounded-2xl p-6 border hover:shadow-md transition-shadow">
                  <h3 className="font-heading text-lg font-semibold mb-2 text-foreground flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary flex-shrink-0" />
                    {item.role}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Start Your Security+ V8 Journey Today
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Build practical skills across Zero Trust, AI threats, security operations, and prepare for SY0-801
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-8 h-14 rounded-xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 !bg-none border-none">
                <Link to="/contact?course=security-plus" className="flex items-center gap-2">
                  Get Started Today
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-2 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white font-bold px-8 h-14 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95">
                <Link to="/courses">View All Courses</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <StickyFooterAndActions />
    </div>
  );
};

export default SecurityPlus;
