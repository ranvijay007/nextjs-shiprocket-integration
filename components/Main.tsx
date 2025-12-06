import Link from "next/link";

export const Main = () => {
  return (
    <div className="mt-16 mx-auto px-4 sm:mt-24 sm:px-6 max-w-7xl">
      <div className="text-center">
        <p className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block">Integrate Shiprocket</span>
          <span className="text-indigo-600 block">With Next.JS</span>
        </p>
        <p className="mt-3 mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl max-w-md">
          Streamline operations, gain powerful insights, and accelerate growth
          with our all-in-one solution that adapts to your business needs.
        </p>
        <div className="mt-5 mx-auto sm:flex sm:justify-center md:mt-8 max-w-md">
          <div className="rounded-md shadow">
            <Link href={"/order"} className="w-full items-center cursor-pointer justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-indigo-600 md:py-4 md:text-lg md:px-10 flex border border-transparent hover:bg-indigo-700">
              Get started
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
