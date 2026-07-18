import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-yellow-500 p-4 flex justify-between items-center">

      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-bold text-white"
      >
        Gold Invest BD
      </Link>


      {/* Menu */}
      <div className="flex gap-6 text-white items-center">

        <Link href="/">
          Home
        </Link>

        <Link href="/dashboard">
          Dashboard
        </Link>

        <Link href="/buy">
          Buy Gold
        </Link>

        <Link href="/sell">
          Sell Gold
        </Link>

        <Link href="/wallet">
          Wallet
        </Link>

        <Link href="/deposit">
          Deposit
        </Link>

        <Link href="/withdraw">
          Withdraw
        </Link>


        <Link
          href="/login"
          className="bg-white text-yellow-600 px-4 py-1 rounded"
        >
          Login
        </Link>

      </div>

    </nav>
  );
}