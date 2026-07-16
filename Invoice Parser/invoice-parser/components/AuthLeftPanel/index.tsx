export default function AuthLeftPanel() {
  return (
    <div className="hidden lg:flex relative bg-[#121212] text-white overflow-hidden">

      {/* Background Circle */}
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/15" />

      <div className="relative z-10 flex flex-col justify-between w-full px-20 py-20">

        {/* Logo & Text */}
        <div>
          <h1 className="text-5xl font-bold tracking-wide">
            Parser.io
          </h1>

          <div className="mt-28 space-y-3">
            <h2 className="text-5xl font-semibold leading-tight">
              Extract Invoice Data
            </h2>

            <h2 className="text-5xl font-semibold leading-tight">
              in Seconds, not Hours
            </h2>
          </div>
        </div>

        {/* Replace these with your image later */}
        <div className="relative h-72">

          <div className="absolute left-0 bottom-12 w-[340px] h-[180px] rounded-3xl bg-gray-600" />

          <div className="absolute left-56 bottom-0 w-[280px] h-[170px] rounded-3xl bg-gray-500" />

        </div>

      </div>

    </div>
  );
}