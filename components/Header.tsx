import Image from "next/image";

export const Header = () => {
  return (
    <div className="mx-auto px-4 sm:px-6 max-w-7xl">
      <nav
        aria-label="Global"
        className="items-center justify-between sm:h-10 md:justify-center relative flex"
      >
        <div className="items-center md:absolute md:inset-y-0 md:left-0 flex flex-1">
          <div className="items-center justify-between w-full md:w-auto flex">
            <Image 
                src="/nextjs.jpg"
                alt="logo"
                height={100}
                width={100}
                className="h-16 w-auto"
            />
          </div>
        </div>
        <div className="flex space-x-10">
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-indigo-600"
          >
            Product
          </a>
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-indigo-600"
          >
            Features
          </a>
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-indigo-600"
          >
            Pricing
          </a>
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-indigo-600"
          >
            Resources
          </a>
          <a
            href="#"
            className="font-medium text-gray-600 hover:text-indigo-600"
          >
            Company
          </a>
        </div>
        <div className="md:absolute md:flex md:items-center md:justify-end md:inset-y-0 md:right-0 hidden">
          <span className="rounded-md inline-flex shadow">
            <a
              href="#"
              className="items-center px-4 py-2 text-base font-medium rounded-md text-indigo-600 bg-white inline-flex border border-transparent hover:bg-gray-50"
            >
              Log in
            </a>
          </span>
          <span className="ml-3 rounded-md inline-flex shadow">
            <a
              href="#"
              className="justify-center rounded-md py-2 px-4 bg-indigo-600 text-sm font-medium text-white shadow-sm inline-flex border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 hover:bg-indigo-700"
            >
              Sign up
            </a>
          </span>
        </div>
      </nav>
    </div>
  );
};
