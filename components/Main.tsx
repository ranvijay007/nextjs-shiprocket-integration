export const Main = () => {
  return (
    <div className="mt-16 mx-auto px-4 sm:mt-24 sm:px-6 max-w-7xl">
      <div className="text-center">
        <p className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
          <span className="block">Transform Your Business</span>
          <span className="text-indigo-600 block">With Our SaaS Platform</span>
        </p>
        <p className="mt-3 mx-auto text-base text-gray-600 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl max-w-md">
          Streamline operations, gain powerful insights, and accelerate growth
          with our all-in-one solution that adapts to your business needs.
        </p>
        <div className="mt-5 mx-auto sm:flex sm:justify-center md:mt-8 max-w-md">
          <div className="rounded-md shadow">
            <a
              href="#"
              className="w-full items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-indigo-600 md:py-4 md:text-lg md:px-10 flex border border-transparent hover:bg-indigo-700"
            >
              Get started
            </a>
          </div>
          <div className="mt-3 rounded-md sm:mt-0 sm:ml-3 shadow">
            <a
              href="#"
              className="w-full items-center justify-center px-8 py-3 text-base font-medium rounded-md text-indigo-600 bg-white md:py-4 md:text-lg md:px-10 flex border border-transparent hover:bg-gray-50"
            >
              Live demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
