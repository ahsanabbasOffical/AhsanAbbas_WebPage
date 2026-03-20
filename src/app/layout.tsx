import ThemeRegistry from "@/theme/ThemeRegistry";
import ClientWrapper from "@/components/ClientWrapper";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <ClientWrapper>{children}</ClientWrapper>
        </ThemeRegistry>
      </body>
    </html>
  );
}