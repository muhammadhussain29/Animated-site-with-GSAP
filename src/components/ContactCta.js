import { asset } from "@/lib/asset";

export default function ContactCta() {
  return (
    <section className="py-24 bg-orange-200 px-10">
      <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
        <span className="inline-block">YOU HAVE A BEAUTIFUL</span>
      </h2>
      <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
        <span className="inline-block">
          PROJECT? LET&apos;S TALK ABOUT IT{" "}
        </span>
      </h2>
      <h2 className="last-heading xl:text-8xl lg:text-7xl md:text-6xl text-4xl text-center overflow-hidden roboto">
        <span className="inline-block">
          AROUND A <span className="underline decoration-4">GOOD COFFEE</span>{" "}
        </span>
      </h2>

      <div className="md:w-80 md:h-80 w-40 h-40 overflow-hidden mx-auto mt-12 flex justify-center items-end">
        <img src={asset("gif.gif")} alt="" />
      </div>
    </section>
  );
}
