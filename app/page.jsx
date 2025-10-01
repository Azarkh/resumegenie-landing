import Navbar from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

export default function HomePage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 via-cyan-50 to-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            <h1 className="text-fluid-h1 leading-tight font-extrabold text-slate-900">
              Transform Your Resume Into <span className="gradient-text">Interview Invitations</span>
            </h1>
            <p className="mt-6 text-fluid-body leading-relaxed text-slate-600 max-w-3xl mx-auto">
              Get AI-powered insights to optimize your resume for ATS systems and land 3x more interviews.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="w-full sm:w-auto">Analyze My Resume Free</Button>
              <Button variant="secondary" className="w-full sm:w-auto">See How It Works</Button>
            </div>
            <p className="mt-6 text-sm text-slate-500">✨ No signup required · Free analysis · Instant results</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="bg-white py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-fluid-h2 font-bold text-slate-900">How It Works</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: "Upload Resume", desc: "Drop your resume PDF or paste text." },
              { title: "AI Analyzes", desc: "Our model scores content, format, and keywords." },
              { title: "Get Insights", desc: "Clear recommendations to boost interviews." },
            ].map((item, i) => (
              <Card key={i} className="hover:-translate-y-1 transition-all">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-400 text-white grid place-items-center shadow-glow">{i+1}</div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gradient-to-b from-white to-blue-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-fluid-h2 font-bold text-slate-900">Powerful Features to Boost Your Career</h2>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: "ATS Optimization", desc: "Beat applicant tracking systems" },
              { title: "Smart Keywords", desc: "Get industry-specific suggestions" },
              { title: "Format Analysis", desc: "Professional layout recommendations" },
              { title: "Action Verbs", desc: "Powerful language improvements" },
            ].map((item, i) => (
              <Card key={i} className="hover:-translate-y-2 hover:shadow-xl transition-all">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-400 shadow-glow" />
                <h3 className="mt-6 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-slate-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="testimonials" className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { num: "10,000+", label: "Resumes Analyzed" },
              { num: "3x", label: "More Interviews" },
              { num: "95%", label: "Improvement Rate" },
              { num: "2 Min", label: "Average Time" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="bg-gradient-to-r from-teal-500 to-cyan-400 bg-clip-text text-transparent font-bold" style={{ fontSize: "clamp(2.5rem, 2rem + 2vw, 4rem)" }}>
                  {s.num}
                </div>
                <div className="mt-2 text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[1,2,3].map((i) => (
              <Card key={i}>
                <p className="text-slate-700">“ResumeGenie helped me tailor my resume and I started getting interviews within a week.”</p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar src={`https://i.pravatar.cc/100?img=${i}`} name="Alex Johnson" />
                  <div>
                    <div className="font-medium text-slate-800">Alex Johnson</div>
                    <div className="text-sm text-slate-500">Product Manager</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-b from-blue-50 to-cyan-50 py-20 md:py-32 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-fluid-h2 font-bold text-slate-900">Ready to Land Your Dream Job?</h2>
          <p className="mt-4 text-fluid-body text-slate-600">Join thousands who've transformed their careers</p>
          <div className="mt-8">
            <Button>Analyze My Resume Free</Button>
          </div>
          <p className="mt-4 text-sm text-slate-500">No signup required · Free analysis · Instant results</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-teal-400 to-cyan-300" />
                <span className="font-semibold">ResumeGenie</span>
              </div>
              <p className="mt-4 text-slate-300">AI-powered resume analyzer to help you land more interviews.</p>
              <div className="mt-6 flex items-center gap-4">
                <a href="#" className="text-slate-300 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition">LinkedIn</a>
                <a href="#" className="text-slate-300 hover:text-white hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition">Twitter</a>
              </div>
            </div>
            <div>
              <div className="font-semibold mb-3">Quick Links</div>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#how" className="hover:text-white">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-3">Resources</div>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold mb-3">Legal</div>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-slate-400">© {new Date().getFullYear()} ResumeGenie. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
}

