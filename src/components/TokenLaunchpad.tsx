import { FC, useState } from "react";
import {
  createInitializeMint2Instruction,
  getMinimumBalanceForRentExemptMint,
  MINT_SIZE,
  TOKEN_2022_PROGRAM_ID,
} from "@solana/spl-token";
import { useWallet } from "@solana/wallet-adapter-react";
import { useConnection } from "@solana/wallet-adapter-react";
import { SystemProgram, Transaction, Keypair } from "@solana/web3.js";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { SpotlightCard } from "./SpotlightCard";

export const TokenLaunchpad: FC = () => {
  const { publicKey, sendTransaction } = useWallet();
  const { connection } = useConnection();

  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [initialSupply, setInitialSupply] = useState("");
  const [loading, setLoading] = useState(false);
  const [txSig, setTxSig] = useState<string | null>(null);

  async function createToken() {
    if (!publicKey) return;
    setLoading(true);
    setTxSig(null);

    try {
      const lamports = await getMinimumBalanceForRentExemptMint(connection);
      const keypair = Keypair.generate();

      const transaction = new Transaction().add(
        SystemProgram.createAccount({
          fromPubkey: publicKey,
          newAccountPubkey: keypair.publicKey,
          space: MINT_SIZE,
          lamports,
          programId: TOKEN_2022_PROGRAM_ID,
        }),
        createInitializeMint2Instruction(
          keypair.publicKey,
          9,
          publicKey,
          publicKey,
          TOKEN_2022_PROGRAM_ID
        )
      );

      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = publicKey;
      transaction.partialSign(keypair);

      const sig = await sendTransaction(transaction, connection);
      setTxSig(sig);
      console.log("Token created:", keypair.publicKey.toBase58());
    } catch (err) {
      console.error("Error creating token:", err);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-20">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          Solana Token Launchpad
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto">
          Create your own SPL token on Solana devnet in seconds.
        </p>
      </div>

      {/* Wallet Connect */}
      <div className="mb-8">
        <WalletMultiButton />
      </div>

      {/* Form Card */}
      <SpotlightCard className="w-full max-w-lg">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Token Name
            </label>
            <input
              className={inputClass}
              placeholder="e.g. My Token"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Symbol
            </label>
            <input
              className={inputClass}
              placeholder="e.g. MTK"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Image URL
            </label>
            <input
              className={inputClass}
              placeholder="https://..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted-foreground">
              Initial Supply
            </label>
            <input
              className={inputClass}
              placeholder="e.g. 1000000"
              type="number"
              value={initialSupply}
              onChange={(e) => setInitialSupply(e.target.value)}
            />
          </div>

          <button
            onClick={createToken}
            disabled={!publicKey || loading}
            className="mt-2 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed font-display"
          >
            {loading ? "Creating..." : "Create Token"}
          </button>

          {txSig && (
            <p className="mt-3 text-center text-xs text-muted-foreground break-all">
              TX: {txSig}
            </p>
          )}
        </div>
      </SpotlightCard>
    </div>
  );
};
