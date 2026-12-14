import { DemoBar } from "@/components/demos/DemoBar";
import { CursorFollower } from "@/components/demos/CursorFollower";

/** Läuft vor dem ersten Zeichnen: In der eingebetteten Ansicht (iframe) wird der Demo-Balken ausgeblendet. */
const embedScript = `try{if(window.self!==window.top)document.documentElement.setAttribute("data-embed","")}catch(e){document.documentElement.setAttribute("data-embed","")}`;

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: embedScript }} />
      <DemoBar />
      {children}
      <CursorFollower />
    </>
  );
}
