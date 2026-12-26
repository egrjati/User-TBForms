function NotFoundPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center md:items-baseline md:justify-center lg:px-44 md:px-32 sm:px-14 px-8 sm:py-0 py-5 ">
      <main className="pb-14 text-center md:text-start">
        <h1 className="text-2xl md:text-5xl text-[#353535] pb-2 font-light tracking-widest">
          404
        </h1>
        <p className="text-[#9E9E9E] text-xl md:text-5xl tracking-wide">
          Lost in fight?
        </p>
      </main>
      <p className="text-[#a7a7a7] text-lg md:text-xl tracking-wide mx-0">
        Find your way home
      </p>
    </div>
  );
}
export default NotFoundPage;
