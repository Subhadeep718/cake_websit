interface ButtonProps {
  text: string;
}

export default function Button({ text }: ButtonProps) {
  return (
    <button className=" mt-10 rounded-full border border-orange-500/50 px-14 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]">
      {text}
    </button>
  );
}
