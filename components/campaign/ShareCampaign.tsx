"use client";
// Campaign URL QR code + editable WhatsApp message.
import { QRCodeSVG } from "qrcode.react";
import { ShareWhatsapp } from "@/components/ai/ShareWhatsapp";
import { t } from "@/lib/i18n";

type Props = { url: string; firstName: string; hospital: string; template: string | null };

const QR_SIZE = 176;

export function ShareCampaign({ url, firstName, hospital, template }: Props) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-start">
      <div className="flex flex-col items-center gap-2">
        <QRCodeSVG value={url} size={QR_SIZE} fgColor="#1c1917" bgColor="#ffffff" marginSize={2} />
        <p className="text-sm text-stone-500">{t.campaign.share.qrCaption}</p>
      </div>
      <div className="flex-1">
        <ShareWhatsapp template={template} link={url} firstName={firstName} hospital={hospital} />
      </div>
    </section>
  );
}
