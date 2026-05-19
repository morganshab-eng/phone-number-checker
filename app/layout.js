export const metadata = {
  title: "Phone Number Checker",
  description: "Check if a phone number is VoIP or a text app number"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
