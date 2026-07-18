import Link from "next/link";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold">
        Gold Invest BD
      </h1>

      <p className="mt-3">
        Welcome to Gold Investment Platform
      </p>


      <div className="flex gap-4 mt-6">

        <Link
          href="/dashboard"
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          Dashboard
        </Link>


        <Link
          href="/wallet"
          className="bg-yellow-500 text-black px-5 py-3 rounded-lg"
        >
          My Wallet
        </Link>

      </div>

    </div>
  );
}