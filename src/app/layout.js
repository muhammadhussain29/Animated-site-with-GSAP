import "./globals.css";

export const metadata = {
  title: "Animate with GSAP",
  description: "We Think Elastic - Animated site built with Next.js and GSAP",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black roboto">{children}</body>
    </html>
  );
}
