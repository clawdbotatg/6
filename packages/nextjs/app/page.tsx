"use client";

import { useState, useEffect } from "react";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth/useScaffoldReadContract";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth/useScaffoldWriteContract";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();
  const [buttonState, setButtonState] = useState<"idle" | "pending" | "success">("idle");

  const { data: count, isLoading: isCountLoading } = useScaffoldReadContract({
    contractName: "Counter",
    functionName: "count",
    watch: true,
  });

  const { writeContractAsync, isMining } = useScaffoldWriteContract({ contractName: "Counter" });

  // Sync isMining to pending state
  useEffect(() => {
    if (isMining) {
      setButtonState("pending");
    }
  }, [isMining]);

  const handleIncrement = async () => {
    if (buttonState !== "idle") return;
    setButtonState("pending");
    try {
      await writeContractAsync({
        functionName: "increment",
      });
      setButtonState("success");
      setTimeout(() => setButtonState("idle"), 2000);
    } catch (e: unknown) {
      console.error("Increment failed:", e);
      setButtonState("idle");
    }
  };

  const buttonText = {
    idle: "Increment",
    pending: "Incrementing...",
    success: "✓ Done!",
  };

  const buttonClass = {
    idle: "btn btn-primary btn-lg",
    pending: "btn btn-primary btn-lg loading",
    success: "btn btn-success btn-lg",
  };

  return (
    <div className="flex items-center flex-col grow pt-10">
      <div className="px-5 w-full max-w-md">
        <h1 className="text-center">
          <span className="block text-4xl font-bold mb-4">Counter</span>
        </h1>

        <div className="flex flex-col items-center gap-8">
          {/* Count Display */}
          <div className="bg-base-200 rounded-3xl p-10 w-full text-center">
            <p className="text-sm text-base-content/60 mb-2">Current Count</p>
            {isCountLoading ? (
              <span className="loading loading-spinner loading-lg"></span>
            ) : (
              <p className="text-6xl font-mono font-bold">{count?.toString() ?? "0"}</p>
            )}
          </div>

          {/* Increment Button */}
          {connectedAddress ? (
            <button
              className={buttonClass[buttonState]}
              onClick={handleIncrement}
              disabled={buttonState !== "idle"}
            >
              {buttonState === "pending" && (
                <span className="loading loading-spinner loading-sm mr-2"></span>
              )}
              {buttonText[buttonState]}
            </button>
          ) : (
            <p className="text-base-content/60">Connect your wallet to increment</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
