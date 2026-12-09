import AuthProvider from "../Components/AuthProvider";
import { getSiteUrl } from "@/lib/siteUrl";

export const metadata = {
  title: "Sign Up | Inquisitive Mind Academy",
  alternates: {
    canonical: `${getSiteUrl()}/signup`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
