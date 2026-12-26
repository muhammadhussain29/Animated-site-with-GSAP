import { NAV_LINKS } from "@/data/site";
import { asset } from "@/lib/asset";

export default function Navbar() {
  return (
    <>
      <nav
        id="navbar"
        className="fixed top-0 w-full bg-black flex justify-between items-center p-5 z-20 transition-all"
      >
        <div className="logo">
          <img className="w-16" src={asset("logo.jpg")} alt="We Think Elastic" />
        </div>
        <div id="nav-btn" className="open block md:hidden cursor-pointer">
          <div id="line-1" className="h-1 w-10 my-2 bg-orange-200" />
          <div id="line-2" className="h-1 w-10 my-2 bg-orange-200" />
        </div>
        <ul className="gap-20 text-xl px-5 md:flex hidden">
          {NAV_LINKS.map((label) => (
            <li key={label}>
              <a className="text-orange-200 hover:text-orange-400" href="#">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <nav
        id="nav-small"
        className="fixed flex flex-col justify-between bg-black z-10 h-screen w-screen -translate-y-24 pt-36 pb-10 translate-x-full"
      >
        <ul className="flex flex-col gap-5 text-4xl font-medium px-10 uppercase">
          {NAV_LINKS.map((label) => (
            <li key={label} className="overflow-hidden">
              <a
                className="inline-block text-orange-200 hover:text-orange-400"
                href="#"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div>
          <p className="text-lg text-orange-200 px-10">
            uncafe@wethinkelastic.com
          </p>
          <p className="text-lg text-orange-200 px-10">01 71 11 35 46</p>
        </div>
      </nav>
    </>
  );
}
