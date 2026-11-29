
import { useCallback, useEffect, useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";

export default function SolanaWalletCard() {
  const { connection } = useConnection();
  const {
    publicKey,
    connected,
    connecting,
    disconnect,
  } = useWallet();

  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [airdropLoading, setAirdropLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const address = publicKey?.toBase58();

  const loadBalance = useCallback(async () => {
    if (!publicKey) {
      setBalance(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const lamports = await connection.getBalance(publicKey);
      setBalance(lamports / LAMPORTS_PER_SOL);
    } catch (err) {
      setError(err.message || "Unable to fetch balance.");
    } finally {
      setLoading(false);
    }
  }, [connection, publicKey]);

  useEffect(() => {
    loadBalance();
  }, [loadBalance]);

  async function copyAddress() {
    if (!address) return;

    try {
      await navigator.clipboard.writeText(address);
      setMessage("Wallet address copied!");
      setError("");
    } catch {
      setError("Could not copy address.");
    }
  }

  async function requestDevnetSOL() {
    if (!publicKey) return;

    setAirdropLoading(true);
    setMessage("");
    setError("");

    try {
      const signature = await connection.requestAirdrop(
        publicKey,
        0.5 * LAMPORTS_PER_SOL
      );

      await connection.confirmTransaction(signature, "confirmed");
      await loadBalance();

      setMessage("Devnet SOL received!");
    } catch (err) {
      setError(
        err.message ||
          "Airdrop failed. Devnet faucet limits may apply."
      );
    } finally {
      setAirdropLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-600">
            SOLANA WALLET
          </p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">
            Your wallet
          </h2>
        </div>

        <div className="rounded-xl bg-emerald-100 p-3 text-xl">
          ◎
        </div>
      </div>

      <div className="mb-5 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 p-5 text-white">
        <p className="text-sm text-emerald-100">
          Devnet balance
        </p>

        <p className="mt-2 text-3xl font-bold">
          {loading
            ? "Loading..."
            : balance !== null
              ? `${balance.toFixed(4)} SOL`
              : "— SOL"}
        </p>

        <p className="mt-2 text-xs text-emerald-100">
          Test network · Solana Devnet
        </p>
      </div>

      {!connected ? (
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Connect your Solana wallet to view your balance
            and access testnet features.
          </p>

          <WalletMultiButton />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-gray-200 p-4">
            <p className="mb-2 text-sm text-gray-500">
              Connected address
            </p>

            <p className="break-all font-mono text-sm text-gray-900">
              {address}
            </p>

            <button
              type="button"
              onClick={copyAddress}
              className="mt-3 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Copy address
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={loadBalance}
              disabled={loading}
              className="rounded-xl border border-emerald-200 px-4 py-3 font-medium text-emerald-700 hover:bg-emerald-50 disabled:opacity-50"
            >
              {loading ? "Refreshing..." : "Refresh balance"}
            </button>

            <button
              type="button"
              onClick={requestDevnetSOL}
              disabled={airdropLoading}
              className="rounded-xl bg-emerald-600 px-4 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {airdropLoading ? "Requesting..." : "Get test SOL"}
            </button>
          </div>

          <button
            type="button"
            onClick={disconnect}
            className="w-full rounded-xl border border-red-200 px-4 py-3 font-medium text-red-600 hover:bg-red-50"
          >
            Disconnect wallet
          </button>
        </div>
      )}

      {connecting && (
        <p className="mt-3 text-sm text-gray-500">
          Connecting wallet...
        </p>
      )}

      {message && (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {message}
        </p>
      )}

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <p className="mt-5 text-xs text-gray-500">
        Devnet only. Test SOL has no real monetary value.
      </p>
    </section>
  );
}
