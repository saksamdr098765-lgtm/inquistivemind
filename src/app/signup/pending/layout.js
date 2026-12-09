import { getSiteUrl } from "@/lib/siteUrl";

export const metadata = {
  title: "Account Pending Approval | Inquisitive Mind Academy",
  alternates: {
    canonical: `${getSiteUrl()}/signup/pending`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignupPendingLayout({ children }) {
  return children;
}
