import { EXPERTISE_COLUMNS } from "@/data/site";

export default function Expertise() {
  return (
    <>
      <section
        id="expertise"
        className="bg-indigo-300 h-screen w-screen overflow-x-hidden px-20 content-center"
      >
        <h1 className="text-center text-black large-text uppercase font-semibold">
          expertise
        </h1>
      </section>
      <section className="bg-indigo-300 -translate-y-1">
        <div className="flex flex-col md:flex-row justify-between py-36 lg:px-28 px-10">
          {EXPERTISE_COLUMNS.map((col) => (
            <div key={col.title}>
              <h5 className="md:text-3xl text-2xl mb-3 mt-8 font-medium">
                {col.title}
              </h5>
              {col.items.map((item) => (
                <p key={item} className="md:text-2xl text-lg text-gray-600">
                  {item}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
