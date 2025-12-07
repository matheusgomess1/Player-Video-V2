import "../styles/video.css";

export const metadata = {
  title: "Player de Vídeo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
