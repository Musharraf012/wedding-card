import Image from "next/image";
import { wedding } from "@/config/wedding";
import { Reveal } from "./motion";

export const Divider = ({ className = "my-5" }: { className?: string }) => (
  <Image src={wedding.assets.divider} width={600} height={60} alt="" unoptimized loading="lazy" className={`mx-auto h-auto w-44 ${className}`} />
);

export default function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal className="text-center text-ivory">
      <p className="label text-gold">{kicker}</p>
      <h2 className="mt-3 text-[1.75rem] leading-tight text-balance">{title}</h2>
      <Divider />
    </Reveal>
  );
}
