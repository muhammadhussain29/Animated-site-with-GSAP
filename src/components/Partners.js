import { PARTNER_LOGOS } from "@/data/site";

export default function Partners() {
  return (
    <section className="flex justify-around items-center flex-wrap">
      {PARTNER_LOGOS.map((logo) => (
        <img
          key={logo.id}
          src={logo.src}
          alt=""
          className="lg:mx-28 lg:my-20 mx-5 my-10"
        />
      ))}
    </section>
  );
}
