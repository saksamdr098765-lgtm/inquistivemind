import AuthProvider from "../Components/AuthProvider";
import { getSiteUrl } from "@/lib/siteUrl";

export const metadata = {
  title: "Login | Inquisitive Mind Academy",
  alternates: {
    canonical: `${getSiteUrl()}/login`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
