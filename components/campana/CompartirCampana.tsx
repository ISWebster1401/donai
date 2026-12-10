"use client";
// QR de la URL de la campaña + mensaje de WhatsApp editable.
import { QRCodeSVG } from "qrcode.react";
import { CompartirWhatsapp } from "@/components/ia/CompartirWhatsapp";

type Props = { url: string; nombrePila: string; hospital: string; plantilla: string | null };

export function CompartirCampana({ url, nombrePila, hospital, plantilla }: Props) {
  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-start">
      <div className="flex flex-col items-center gap-2">
        <QRCodeSVG value={url} size={176} fgColor="#1c1917" bgColor="#ffffff" marginSize={2} />
        <p className="text-sm text-stone-500">Escanea para sumarte</p>
      </div>
      <div className="flex-1">
        <CompartirWhatsapp plantilla={plantilla} link={url} nombrePila={nombrePila} hospital={hospital} />
      </div>
    </section>
  );
}
