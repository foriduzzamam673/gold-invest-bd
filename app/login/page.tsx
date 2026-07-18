export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-yellow-600 text-center">
          Login
        </h1>

        <div className="mt-6">
          <label className="block text-gray-700 mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg"
          />
        </div>


        <div className="mt-4">
          <label className="block text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full border p-3 rounded-lg"
          />
        </div>


        <button className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg">
          Login
        </button>


        <p className="mt-4 text-center text-gray-600">
          Don't have an account?
        </p>

      </div>
    </main>
  );
}