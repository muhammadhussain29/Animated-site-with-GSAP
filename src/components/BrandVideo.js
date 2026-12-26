import { asset } from "@/lib/asset";

export default function BrandVideo() {
  return (
    <section className="text-center md:h-screen relative">
      <video
        id="brand-video"
        className="w-96 mx-auto"
        src={asset("video-start.mp4")}
        loop
        autoPlay
        muted
        playsInline
      />
    </section>
  );
}
