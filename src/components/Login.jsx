import React from "react";

const Login = ({ setToggle, toggle }) => {
  return (
    <div className="min-h-screen flex justify-center items-center px-4 py-12 bg-slate-100">
      <div className="w-full max-w-md  shadow-xl bg-white/80 backdrop-blur-xl border-slate-200/50 sm:p-10 p-8 rounded-2xl ">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium mb-2">Welcome back</h1>
          <p>Sign in to your account</p>
        </div>
        <form className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2 text-slate-700 "
            >
              Email{" "}
            </label>
            <input
              type="email"
              id="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2 text-slate-700 "
            >
              Password{" "}
            </label>
            <input
              type="password"
              id="password"
              required
              placeholder="**********"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-slate-900 text-white px-3 py-4 rounded-2xl "
          >
            Sign in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 ">
          Don't have an account? {"  "}
          <button
            onClick={() => {
              setToggle(!toggle);
            }}
            className="font-semibold text-slate-700"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
