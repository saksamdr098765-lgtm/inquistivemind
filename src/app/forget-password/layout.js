import AuthProvider from "../Components/AuthProvider";
import { getSiteUrl } from "@/lib/siteUrl";

export const metadata = {
  title: "Forgot Password | Inquisitive Mind Academy",
  alternates: {
    canonical: `${getSiteUrl()}/forget-password`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
