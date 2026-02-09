import HeroImg1 from "@/assets/img/heroImg1.png";
interface HeroImgProps {
  Animation: string;
}
export default function HeroImg({ Animation }: HeroImgProps) {
  return (
    <div
      className={`relative flex-1 h-125 w-125 rotate-340 drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)] ${Animation}`}
    >
      <img
        src={HeroImg1}
        className="h-full w-full object-cover animate-float"
        alt="Cupcake"
      />
    </div>
  );
}
