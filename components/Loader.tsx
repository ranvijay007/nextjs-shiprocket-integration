const Loader = () => {
  return (
    <span className="fixed inset-0 z-50 flex h-screen items-center justify-center bg-white/50 backdrop-blur-sm dark:bg-gray-900/50">
      <div
        className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-e-transparent align-[-0.125em] text-surface motion-reduce:animate-[spin_1.5s_linear_infinite] dark:text-white"
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </span>
  );
};

export default Loader;
