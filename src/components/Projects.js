import { asset } from "@/lib/asset";

export default function Projects() {
  return (
    <section className="mb-60 mx-10 flex flex-col justify-center items-center">
      <div className="flex md:flex-row flex-col justify-between items-end">
        <div className="md:mr-32 md:-translate-y-14 md:w-2/3">
          <div className="relative overflow-hidden hover:m-3 transition-all">
            <video
              className="custom-cursor inline-block hover:scale-110 transition-all"
              src={asset("p-1.mp4")}
              loop
              autoPlay
              muted
              playsInline
            />
          </div>
          <p className="text-white text-lg uppercase mt-4">hec paris iec</p>
          <h5 className="text-white text-xl capitalize">
            branding, digital, strategy
          </h5>
        </div>
        <div className="md:ml-32 md:w-2/4">
          <div className="overflow-hidden hover:m-3 transition-all">
            <img
              className="custom-cursor inline-block hover:scale-110 transition-all"
              src={asset("p-2.webp")}
              alt="White Coffee"
            />
          </div>
          <p className="text-white text-lg uppercase mt-4">WHITE COFFEE</p>
          <h5 className="text-white text-xl capitalize">
            Branding, Strategy
          </h5>
        </div>
      </div>

      <div className="mt-10 flex md:flex-row flex-col justify-between items-start">
        <div className="md:w-2/4 md:-translate-y-10 md:mr-32">
          <div className="overflow-hidden hover:m-3 transition-all">
            <video
              className="custom-cursor inline-block hover:scale-110 transition-all"
              src={asset("p-3.mp4")}
              loop
              autoPlay
              muted
              playsInline
            />
          </div>
          <p className="text-white text-lg uppercase mt-4">BEEV</p>
          <h5 className="text-white text-xl capitalize">
            branding, digital, strategy
          </h5>
        </div>
        <div className="md:ml-32 md:translate-y-28 md:w-2/3">
          <div className="overflow-hidden hover:m-3 transition-all">
            <img
              className="custom-cursor inline-block hover:scale-110 transition-all"
              src={asset("p-4.webp")}
              alt="Peugeot"
            />
          </div>
          <p className="text-white text-lg uppercase mt-4">peugeot</p>
          <h5 className="text-white text-xl capitalize">branding</h5>
        </div>
      </div>

      <div className="mt-24 flex justify-center items-start">
        <div className="md:w-3/6 md:translate-y-20">
          <div className="overflow-hidden hover:m-3 transition-all">
            <img
              className="custom-cursor inline-block hover:scale-110 transition-all"
              src={asset("p-5.webp")}
              alt="Kreme"
            />
          </div>
          <p className="text-white text-lg uppercase mt-4">kreme</p>
          <h5 className="text-white text-xl capitalize">
            branding, strategy
          </h5>
        </div>
      </div>

      <div className="oval text-orange-200 translate-y-40">
        <button className="uppercase md:text-lg text-sm text-center text-orange-200">
          discover all <br />
          our projects
        </button>
      </div>
    </section>
  );
}
