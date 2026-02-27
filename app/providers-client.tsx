"use client";

import { useMemo, useState } from "react";
import {
  AuthProvider,
  getDefaultConfig,
  OpenfortProvider,
} from "@openfort/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createConfig, WagmiProvider } from "wagmi";
import { DemoSessionProvider } from "@/state/demo-session-provider";
import { resolveOpenfortDefaultChain } from "@/lib/openfort/chains";

function isValidKey(value: string | undefined): value is string {
  return Boolean(value && value.trim().length > 0);
}

export function ProvidersClient({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const openfortPublishableKey =
    process.env.NEXT_PUBLIC_OPENFORT_PUBLISHABLE_KEY;
  const shieldPublishableKey =
    process.env.NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY;
  const defaultChain = resolveOpenfortDefaultChain(
    process.env.NEXT_PUBLIC_OPENFORT_DEFAULT_CHAIN,
  );

  if (!isValidKey(openfortPublishableKey)) {
    return (
      <DemoSessionProvider providerDisabledReason="Set NEXT_PUBLIC_OPENFORT_PUBLISHABLE_KEY to a valid Openfort publishable key.">
        {children}
      </DemoSessionProvider>
    );
  }

  if (!isValidKey(shieldPublishableKey)) {
    return (
      <DemoSessionProvider providerDisabledReason="Set NEXT_PUBLIC_OPENFORT_SHIELD_PUBLISHABLE_KEY to your Openfort embedded wallet key.">
        {children}
      </DemoSessionProvider>
    );
  }

  const wagmiConfig = useMemo(
    () =>
      createConfig(
        getDefaultConfig({
          appName: "Machines Cards Demo",
          chains: [defaultChain],
          walletConnectProjectId:
            process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID,
        }),
      ),
    [defaultChain],
  );

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <OpenfortProvider
          publishableKey={openfortPublishableKey}
          walletConfig={{
            shieldPublishableKey,
            ethereumProviderPolicyId:
              process.env.NEXT_PUBLIC_OPENFORT_POLICY_ID,
            createEncryptedSessionEndpoint:
              "/api/openfort/encryption-session",
            recoverWalletAutomaticallyAfterAuth: false,
          }}
          uiConfig={{
            authProviders: [AuthProvider.EMAIL_OTP],
            walletConnectCTA: "modal",
            enforceSupportedChains: true,
          }}
        >
          <DemoSessionProvider>{children}</DemoSessionProvider>
        </OpenfortProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
