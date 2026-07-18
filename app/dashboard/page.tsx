export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-yellow-600">
        Gold Invest BD Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mt-8">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600">
            Gold Balance
          </h2>
          <p className="text-3xl font-bold text-yellow-600 mt-2">
            0 Gram
          </p>
        </div>


        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600">
            Wallet Balance
          </h2>
          <p className="text-3xl font-bold text-green-600 mt-2">
            ৳ 0
          </p>
        </div>


        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-600">
            Live Gold Price
          </h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            ৳ 0/g
          </p>
        </div>

      </div>


      <div className="flex gap-4 mt-10">

        <button className="bg-yellow-500 text-white px-6 py-3 rounded-lg">
          Buy Gold
        </button>

        <button className="bg-red-500 text-white px-6 py-3 rounded-lg">
          Sell Gold
        </button>

      </div>

    </main>
  );
}