import Header from "./components/Header";
import Footer from "./components/Footer";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html lang={lang}>
      <Header></Header>
      <main>{children}</main>
      <Footer></Footer>
    </html>
  );
}