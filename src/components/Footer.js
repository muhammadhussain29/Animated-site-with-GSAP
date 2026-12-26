export default function Footer() {
  return (
    <footer className="md:pt-32 pt-10 px-12">
      <h2 className="xl:text-8xl lg:text-7xl md:text-5xl text-2xl roboto text-orange-200/50">
        FOLLOWING /{" "}
        <span className="text-orange-200 overflow-x-hidden decoration-4 underline">
          PROJECTS
        </span>
      </h2>
      <div className="flex md:flex-row flex-col md:justify-between md:items-center text-orange-200 md:mt-16 mt-8 md:mb-10 mb-8">
        <p className="text-sm">© 2024 WETHINKELASTIC</p>
        <p className="text-sm hover:text-orange-300">OUR NEWS</p>
        <p className="text-sm hover:text-orange-300">
          UNCAFE@WETHINKELASTIC.COM
        </p>
        <p className="text-sm hover:text-orange-300">COOKIES</p>
        <p className="text-sm hover:text-orange-300">LEGAL NOTICE</p>
      </div>
    </footer>
  );
}
