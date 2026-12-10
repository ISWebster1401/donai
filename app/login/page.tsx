import Link from "next/link";
import { LoginFlow } from "@/components/auth/LoginFlow";
import { t } from "@/lib/i18n";

export const metadata = { title: t.campaign.auth.loginPageTitle };

export default function LoginPage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 px-6 py-12">
      <Link href="/" className="font-semibold text-red-600">{t.common.brand}</Link>
      <h1 className="text-4xl font-bold tracking-tight">{t.campaign.auth.loginHeading}</h1>
      <p className="text-lg text-stone-600">{t.campaign.auth.loginHint}</p>
      <LoginFlow />
    </main>
  );
}
