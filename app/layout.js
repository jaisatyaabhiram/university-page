import "./globals.css";

export const metadata = {
  title: "JG University — Where Knowledge Meets Excellence",
  description:
    "JG University is a New Age Tech-Driven University in Ahmedabad offering MBA, BBA, BCA, MCA, B.Tech, B.Com and more. UGC Approved. Admissions Open 2026–27.",
  keywords: "JG University, MBA Ahmedabad, BBA Gujarat, BCA MCA courses, best university Ahmedabad",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
