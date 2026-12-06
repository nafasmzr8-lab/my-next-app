 export default function Newsletter() {
  return (
    <section className="relative z-10 mx-auto -mb-20 max-w-7xl px-4 md:px-6">
      <div className="grid items-center gap-6 rounded-3xl bg-black p-6 text-white md:grid-cols-2 md:px-16 md:py-10">
        <h2 className="text-3xl font-black md:text-4xl">
          STAY UPTO DATE ABOUT OUR LATEST OFFERS
        </h2>
        <div className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Enter your email address"
            className="rounded-full bg-white px-5 py-3 text-sm text-black outline-none"
          />
          <button className="rounded-full bg-white py-3 text-sm font-medium text-black">
            Subscribe to Newsletter
          </button>
        </div>
      </div>
    </section>
  );
}