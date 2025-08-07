const Hero = () => {
   return (
    <div className="relative bg-gray-900 min-h-screen flex items-center justify-center pt-15">
      <div className="absolute inset-x-0 bottom-0">
        <svg
          viewBox="0 0 224 12"
          fill="currentColor"
          className="w-full -mb-1 text-white"
          preserveAspectRatio="none"
        >
          <path d="M0,0 C48.8902582,6.27314026 86.2235915,9.40971039 112,9.40971039 C137.776408,9.40971039 175.109742,6.27314026 224,0 L224,12.0441132 L0,12.0441132 L0,0 Z" />
        </svg>
      </div>
      <div className="px-4 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8">
        <div className="relative max-w-2xl sm:mx-auto sm:max-w-xl md:max-w-4xl sm:text-center">
          <h2 className="mb-6 font-sans text-6xl font-bold tracking-tight text-white md:text-7xl xl:text-8xl sm:leading-none">
            NGEN DataStream
            <br className="hidden md:block" />
          </h2>
          <div className="mb-6 text-xl font-thin tracking-wide text-gray-300 md:text-2xl lg:text-3xl">
            <div className="typewriter-line-1">
              Daily NextGen Simulations in the Cloud
            </div>
          </div>
          
          <p className="max-w-lg mb-10 text-sm font-thin tracking-wide text-gray-500 sm:text-base md:text-xl lg:text-2xl sm:mx-auto md:mb-16 fade-in-glow">
          Built for Hydrologists, Improved by Community
          </p>
          <a
            href="#features"
            aria-label="Scroll down"
            className="flex items-center justify-center w-10 h-10 mx-auto text-white duration-300 transform border border-gray-400 rounded-full hover:text-teal-accent-400 hover:border-teal-accent-400 hover:shadow hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="currentColor"
            >
              <path d="M10.293,3.293,6,7.586,1.707,3.293A1,1,0,0,0,.293,4.707l5,5a1,1,0,0,0,1.414,0l5-5a1,1,0,1,0-1.414-1.414Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};
export default Hero;