import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Rocket,
  Search,
  Users,
  TrendingUp,
  ShieldCheck,
  Lock,
  BookOpen,
  Server,
  Heart,
  Sprout,
  Accessibility,
  Star,
  GraduationCap,
  Briefcase,
  Lightbulb,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="absolute inset-0 bg-[var(--gradient-hero)]" />
          <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
            <motion.div {...fadeUp}>
              <p className="text-primary font-semibold text-sm tracking-wide uppercase mb-4">
                About ECLearnix
              </p>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
                Empowering Students Through
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  {" "}Meaningful Events
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
                We're building India's most trusted platform to discover, join, and grow through college events — so no opportunity goes unnoticed.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Vision */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div {...fadeUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Vision</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Where every student has equal access to the events that shape careers.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Rocket className="w-6 h-6" />,
                  title: "Future-Ready Students",
                  text: "Bridge the gap between classrooms and careers through hands-on experiences at hackathons, workshops, and seminars.",
                },
                {
                  icon: <TrendingUp className="w-6 h-6" />,
                  title: "Transforming Education Events",
                  text: "Move beyond notice boards. A single platform where events are discoverable, accessible, and impactful.",
                },
                {
                  icon: <Star className="w-6 h-6" />,
                  title: "Why It Matters",
                  text: "The right event at the right time can change a student's trajectory — we make sure they never miss it.",
                },
              ].map((item, i) => (
                <motion.div key={item.title} {...fadeUp} transition={{ delay: i * 0.1 }}>
                  <Card className="h-full border-border shadow-[var(--shadow-card)]">
                    <CardContent className="p-6">
                      <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 text-primary mb-4">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-16 md:py-20 bg-primary/[0.03]">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div {...fadeUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">What We Do</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A simple, powerful platform built for the college ecosystem.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: <Search className="w-6 h-6" />,
                  title: "Discover Events",
                  text: "Search and filter hackathons, workshops, seminars, and competitions across colleges and cities.",
                },
                {
                  icon: <Users className="w-6 h-6" />,
                  title: "Network & Connect",
                  text: "Meet fellow students, industry professionals, and mentors who share your interests.",
                },
                {
                  icon: <TrendingUp className="w-6 h-6" />,
                  title: "Grow Your Skills",
                  text: "Participate in events that build real-world skills, earn recognition, and boost your profile.",
                },
              ].map((item, i) => (
                <motion.div key={item.title} {...fadeUp} transition={{ delay: i * 0.1 }}>
                  <Card className="h-full border-border shadow-[var(--shadow-card)]">
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center p-3 rounded-xl bg-accent/10 text-accent mb-4">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Trust Us */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div {...fadeUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Why Trust Us</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Built with integrity, designed for students.
              </p>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  icon: <ShieldCheck className="w-5 h-5" />,
                  title: "Full Transparency",
                  text: "Every event listing is verified. What you see is what you get — no hidden fees, no misleading info.",
                },
                {
                  icon: <Lock className="w-5 h-5" />,
                  title: "Privacy First",
                  text: "Your data stays yours. We follow strict security practices and never sell personal information.",
                },
                {
                  icon: <BookOpen className="w-5 h-5" />,
                  title: "Education-Focused",
                  text: "We exist to serve students and educators — every feature is designed with learning in mind.",
                },
                {
                  icon: <Server className="w-5 h-5" />,
                  title: "Reliable Platform",
                  text: "Built on modern, scalable infrastructure so the platform is fast and available when you need it.",
                },
              ].map((item, i) => (
                <motion.div key={item.title} {...fadeUp} transition={{ delay: i * 0.08 }}>
                  <div className="flex gap-4 p-5 rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
                    <div className="flex-shrink-0 mt-0.5 p-2 rounded-lg bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Who It Helps */}
        <section className="py-16 md:py-20 bg-primary/[0.03]">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div {...fadeUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Who It Helps</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Designed for every corner of the education ecosystem.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {[
                { icon: <GraduationCap className="w-7 h-7" />, label: "Students", desc: "Discover and join events that build skills and open doors." },
                { icon: <BookOpen className="w-7 h-7" />, label: "Faculty", desc: "Organize and promote academic events effortlessly." },
                { icon: <Briefcase className="w-7 h-7" />, label: "Professionals", desc: "Mentor, network, and recruit from top talent pools." },
                { icon: <Lightbulb className="w-7 h-7" />, label: "Entrepreneurs", desc: "Spot talent and find collaborators at college events." },
              ].map((item, i) => (
                <motion.div key={item.label} {...fadeUp} transition={{ delay: i * 0.08 }}>
                  <Card className="h-full border-border shadow-[var(--shadow-card)] text-center">
                    <CardContent className="p-6">
                      <div className="inline-flex items-center justify-center p-3 rounded-full bg-accent/10 text-accent mb-3">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.div {...fadeUp} className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Our Values</h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { icon: <BookOpen className="w-5 h-5" />, title: "Learning First", text: "Every decision we make starts with one question — does this help someone learn?" },
                { icon: <Sprout className="w-5 h-5" />, title: "Community Growth", text: "We grow when our community grows. Collaboration over competition." },
                { icon: <Accessibility className="w-5 h-5" />, title: "Accessibility", text: "Great events shouldn't be limited by geography, budget, or background." },
                { icon: <Heart className="w-5 h-5" />, title: "Opportunity for Everyone", text: "We believe talent is everywhere — opportunity should be too." },
              ].map((item, i) => (
                <motion.div key={item.title} {...fadeUp} transition={{ delay: i * 0.08 }}>
                  <div className="flex gap-3 items-start p-4 rounded-xl border border-border bg-card">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm mb-0.5">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <motion.div
              {...fadeUp}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent p-10 md:p-16 text-center"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(0_0%_100%/0.1),transparent)]" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
                  Join thousands of students already using AllCollegeEvent to find their next opportunity.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={() => navigate("/auth")}
                    className="h-12 px-8 bg-card text-foreground hover:bg-card/90 font-semibold shadow-lg"
                  >
                    Join Now — It's Free
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => navigate("/events")}
                    className="h-12 px-8 bg-primary-foreground/20 border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/30 font-semibold backdrop-blur-sm"
                  >
                    Explore Events
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
