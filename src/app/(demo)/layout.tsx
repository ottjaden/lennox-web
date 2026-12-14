import { DemoBar } from "@/components/demos/DemoBar";

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <DemoBar />
      {children}
    </>
  );
}
