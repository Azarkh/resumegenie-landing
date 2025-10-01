import "./globals.css";

export const metadata = {
  title: "ResumeGenie — AI Resume Analyzer",
  description: "Get AI-powered insights to optimize your resume for ATS systems.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}

