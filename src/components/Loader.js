import { LOADER_IMAGES } from "@/data/site";

export default function Loader() {
  return (
    <div
      id="loader"
      className="flex justify-center items-center bg-orange-200 h-screen w-screen z-30 fixed top-0 overflow-hidden"
    >
      {LOADER_IMAGES.map((img) => (
        <img
          key={img.id}
          className={`load-img-${img.id} hidden`}
          src={img.src}
          alt=""
        />
      ))}
    </div>
  );
}
