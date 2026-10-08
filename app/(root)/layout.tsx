import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BrokerBar from "@/components/layout/BrokerBar";

export default async function setupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BrokerBar />
      <Header />
      {children}
      <Footer />
    </>
  );
}
