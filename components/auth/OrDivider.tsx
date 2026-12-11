// "or use your email" separator between Google and the email link.
import { t } from "@/lib/i18n";

export function OrDivider() {
  return (
    <div className="flex items-center gap-3 text-sm text-stone-500" role="separator">
      <span className="h-px flex-1 bg-stone-200" />
      {t.campaign.auth.orEmail}
      <span className="h-px flex-1 bg-stone-200" />
    </div>
  );
}
