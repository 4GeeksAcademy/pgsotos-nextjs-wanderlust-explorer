import Link from "next/link";

const Hero = () => (
  <section className="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-500 text-white">
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 md:px-6 md:py-28 lg:py-36">
      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
        Find your next unforgettable experience
      </h1>
      <p className="max-w-xl text-lg text-indigo-50 md:text-xl">
        Discover unique experiences around the world, from food tours in
        Bangkok to sailing routes on the Adriatic, and save the ones you love.
      </p>
      <Link
        href="/experiences"
        className="inline-flex min-h-12 items-center rounded-full bg-white px-8 text-base font-semibold text-indigo-700 shadow-lg transition-colors hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        Explore experiences
      </Link>
    </div>
  </section>
);

export default Hero;
