import React from "react";

const Register = ({ setToggle, toggle }) => {
  return (
    <div className="min-h-screen flex justify-center items-center px-4 py-7 bg-slate-100">
      <div className="w-full max-w-md  shadow-xl bg-white/80 backdrop-blur-xl border-slate-200/50 sm:p-10 p-8 rounded-2xl ">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-medium mb-2">Create Account</h1>
          <p>Join us today</p>
        </div>
        <form className="space-y-5">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium mb-2 text-slate-700 "
            >
              Full Name{" "}
            </label>
            <input
              type="text"
              id="name"
              required
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm"
            />
          </div>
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
            Sign up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600 ">
          Already have an account? {"  "}
          <button
            onClick={() => {
              setToggle(!toggle);
            }}
            className="font-semibold text-slate-700"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};

export default Register;
