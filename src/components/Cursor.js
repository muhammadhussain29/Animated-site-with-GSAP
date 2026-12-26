export default function Cursor() {
  return (
    <div
      id="cursor"
      className="w-16 z-10 h-16 rounded-full cursor-default bg-black text-white hidden fixed justify-center items-center text-3xl pointer-events-none"
    >
      &rarr;
    </div>
  );
}
