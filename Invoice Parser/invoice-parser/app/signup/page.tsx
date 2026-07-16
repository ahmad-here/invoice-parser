import AuthLeftPanel from "@/components/AuthLeftPanel";

export default function SignupPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <AuthLeftPanel />

      <div className="flex items-center justify-center bg-white px-6">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold text-center mb-8">
            Welcome to Parser.io
          </h1>

          {/* Google Button */}
          <button className="w-full h-12 rounded-full bg-sky-100 hover:bg-sky-200 transition font-medium mb-6">
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center mb-6">
            <div className="flex-1 border-t"></div>
            <span className="px-4 text-sm text-gray-500">
              Or use Email
            </span>
            <div className="flex-1 border-t"></div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-xs uppercase text-gray-500 mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              className="w-full h-12 rounded-lg bg-gray-100 px-4 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-xs uppercase text-gray-500 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="johndoe@email.com"
              className="w-full h-12 rounded-lg bg-gray-100 px-4 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-xs uppercase text-gray-500 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full h-12 rounded-lg bg-gray-100 px-4 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button className="w-full h-12 rounded-lg bg-[#2F3437] text-white hover:bg-black transition">
            Sign Up
          </button>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <a href="/login" className="font-semibold text-black">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}