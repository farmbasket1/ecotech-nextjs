
export const metadata = { title: "EcoTech Nexus", description: "Environmental tech innovation hub" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
