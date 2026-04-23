import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Header />
      <Sidebar />
      {/* Main content sits to the right of the sidebar and below the header */}
      <main className="ml-56 pt-16 p-4 overflow-y-auto h-screen">
        {children}
      </main>
    </>
  );
}
