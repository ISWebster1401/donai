export const ai = {
  phraseLabel: "Cuéntanos qué pasa",
  phrasePlaceholder: "Operan a mi mamá María el viernes en el Hospital de ejemplo, necesitamos 8 donantes",
  phraseHint: "No incluyas diagnósticos ni datos médicos. Solo el nombre de pila.",
  phraseSubmit: "Continuar",
  phraseReading: "Leyendo…",
  phraseManual: "Prefiero llenar el formulario",
  phraseFallback: "No pudimos leerlo automáticamente. Completa los datos abajo.",
  shareLabel: "Mensaje para compartir (puedes editarlo)",
  shareButton: "Compartir por WhatsApp",
  shareDefault: (name: string, hospital: string) =>
    `Hola! ${name} necesita donantes de sangre en ${hospital}. Si puedes, súmate aquí (es voluntario): {{LINK}}`,
  chatOpen: "¿Puedo donar? Pregúntale al asistente",
  chatTitle: "¿Puedo donar?",
  chatEmpty: "Pregunta por edad, peso o qué documento llevar.",
  chatTyping: "Escribiendo…",
  chatPlaceholder: "Escribe tu pregunta",
  chatSend: "Enviar",
  chatFallback:
    "Los requisitos generales son: tener entre 17 y 70 años (a los 17, con autorización escrita de padre, madre o tutor), pesar más de 50 kg y llevar documento con RUN y foto.",
} as const;
