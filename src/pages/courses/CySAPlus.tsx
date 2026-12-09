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
import courseImage from "@/assets/course/CYSA+.png";
import StickyFooterAndActions from "@/components/StickyFooterAndActions";

const CySAPlus = () => {
  const skills = [
    "Identify and investigate suspicious activity across networks, endpoints, and cloud environments to uncover potential security threats.",
    "Monitor and analyze data using industry-standard tools such as SIEM and EDR platforms.",
    "Identify, prioritize, and mitigate vulnerabilities using risk-based approaches.",
    "Investigate and respond to security incidents using structured processes and real-world techniques.",
    "Clearly communicate security findings and risks to stakeholders through reports and dashboards.",
    "Apply security practices across cloud and hybrid environments while supporting efficient and effective operations.",
  ];

  const modules = [
    {
      title: "Security Operations",
      weight: "34%",
      hasAiFocus: true,
      topics: [
        "System and network architecture concepts in SecOps: architecture components, identity, and logging",
        "Analyzing indicators of potential malicious activity across networks, endpoints, cloud, and identity systems",
        "Using SIEM, EDR, packet analysis tools, and threat intelligence platforms to determine malicious activity",
        "Threat intelligence and threat-hunting frameworks, data sources, and investigation methods",
        "Efficiency and process improvement in security operations through automation and workflows",
        "Use of AI in security operations: use cases, risks, and governance considerations",
      ],
    },
    {
      title: "Vulnerability Management",
      weight: "26%",
      topics: [
        "Implementing appropriate vulnerability scanning methods across systems, networks, and applications",
        "Analyzing output from vulnerability assessment tools to identify findings and security gaps",
        "Prioritizing and mitigating vulnerabilities with risk-based scoring systems, threat intelligence, and business context",
        "Control types, risks, policies, and compliance practices used in vulnerability management",
      ],
    },
    {
      title: "Incident Response and Management",
      weight: "24%",
      topics: [
        "Attack methodology frameworks including MITRE ATT&CK and the Cyber Kill Chain",
        "Incident response lifecycle: preparation, detection, analysis, containment, eradication, and recovery",
        "Incident response techniques: triage, evidence handling, escalation, remediation, and root cause identification",
      ],
    },
    {
      title: "Reporting and Communication",
      weight: "16%",
      topics: [
        "Vulnerability management reporting, dashboards, and communication to support escalation during security events",
        "Security operations & incident response reporting: documentation, post-incident reviews, and metrics (detection, response, and remediation effectiveness)",
      ],
    },
  ];

  const careerRoles = [
    {
      role: "Network Engineer",
      description:
        "Designs, plans, and implements resilient network infrastructures including LANs, WANs, and enterprise intranets.",
    },
    {
      role: "Network Administrator",
      description:
        "Manages and maintains existing networks day-to-day to ensure optimal performance, security, and availability.",
    },
    {
      role: "Cybersecurity Analyst / Engineer",
      description:
        "Plans, implements, and monitors security measures; assesses system vulnerabilities and executes risk mitigation strategies to protect critical infrastructure.",
    },
    {
      role: "Penetration Tester",
      description:
        "Simulates cyberattacks on systems, networks, and applications to uncover weaknesses and recommend defensive improvements.",
    },
    {
      role: "Data Analyst",
      description:
        "Analyzes organizational and telemetry data to provide actionable insights supporting security and business decisions.",
    },
    {
      role: "IT Manager",
      description:
        "Oversees enterprise IT infrastructure, ensuring systems, networks, and data stay secure while aligning technology teams with business goals.",
    },
  ];

  const examDetails = [
    { label: "Exam Version", value: "V4 (New Version)" },
    { label: "Exam Series Code", value: "CS0-004" },
    { label: "Launch Date", value: "June 23, 2026" },
    { label: "Questions", value: "Maximum of 85" },
    { label: "Duration", value: "165 minutes" },
    { label: "Passing Score", value: "750 (scale of 100–900)" },
    { label: "Languages", value: "English (FR, JA, ES, PT coming soon)" },
    { label: "Recommended Exp.", value: "~4 years SOC / vulnerability analyst" },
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
                  <span className="text-sm font-medium">CompTIA CySA+ V4 • Intermediate</span>
                </div>
                <Badge className="bg-white text-primary hover:bg-white font-semibold px-3 py-1 rounded-full">
                  CS0-004
                </Badge>
              </div>

              <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6 animate-float">
                CySA+ (V4)
              </h1>

              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                CompTIA Cybersecurity Analyst (CySA+) validates your ability to detect, analyze, and respond to threats in security operations and vulnerability management roles—focusing on continuous SIEM/EDR monitoring, AI in SecOps, incident response, and executive risk communication.
              </p>

              <div className="flex flex-wrap gap-6 text-white/85 mb-8">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="font-medium">10 Weeks</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span className="font-medium">600+ Students</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  <span className="font-medium">SOC &amp; Vulnerability Focus</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-purple-600 text-white hover:bg-purple-700 font-bold px-8 h-12 rounded-full shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 !bg-none border-none">
                  <Link to="/contact?course=cysa-plus" className="flex items-center gap-2">
                    <span>Enroll Now</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white bg-transparent hover:bg-white hover:text-purple-600 font-bold px-8 h-12 rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
                  <Link to="/contact" className="flex items-center gap-2">
                    <span>Download Syllabus</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <img
                src={courseImage}
                alt="CompTIA CySA+ V4 (CS0-004) Course"
                className="w-full h-auto rounded-2xl shadow-2xl border-4 border-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview & Exam Details */}
      <section className="py-16 bg-light-section/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                Course Overview &amp; CS0-004 Exam Details
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Updated for CySA+ V4 (CS0-004), this hands-on training prepares SOC and vulnerability analysts to investigate threats across cloud, network, and endpoint telemetry, integrate AI responsibly in security operations, and drive incident response.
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
                  Exam Details (CS0-004)
                </h3>
                <div className="divide-y divide-border">
                  {examDetails.map((detail) => (
                    <div key={detail.label} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                      <span className="text-muted-foreground">{detail.label}</span>
                      <span className="font-semibold text-right text-foreground">{detail.value}</span>
                    </div>
                  ))}
                </div>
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
                CySA+ (V4) Exam Objectives &amp; Modules
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Aligned with the 4 weighted domains of the CompTIA CySA+ V4 (CS0-004) exam blueprint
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
                              Includes AI in SecOps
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
                Explore Your Career Path with CySA+
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Advance from network and systems roles into specialized SOC, threat hunting, vulnerability management, and security leadership positions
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
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your CySA+ V4 Journey?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Master SIEM/EDR threat detection, MITRE ATT&amp;CK incident response, vulnerability management, and prepare for CS0-004
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-white/90 font-bold px-8 h-14 rounded-xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 !bg-none border-none">
                <Link to="/contact?course=cysa-plus">
                  Get Started Today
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

export default CySAPlus;
