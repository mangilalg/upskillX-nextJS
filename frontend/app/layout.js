import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "@/components/Navbar";
import NextTopLoader from "nextjs-toploader";

export const metadata = {
  title: "UpSkillX - Elevate Your Skills",
  description:
    "Learn in-demand skills from industry experts and transform your career path with our world-class courses.",
  keywords:
    "online learning, courses, education, upskilling, professional development",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="min-h-screen m-0 p-0 overflow-x-hidden"
        suppressHydrationWarning
      >
        <NextTopLoader
          color="linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%)"
          initialPosition={0.08}
          crawlSpeed={400}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #667eea,0 0 5px #764ba2"
        />
        <Navbar />
        {children}

        {/* Toast Notifications Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}
