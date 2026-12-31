/** One switch for the whole app: NEXT_PUBLIC_NETWORK=mainnet | testnet. Defaults to testnet. */
const raw = process.env.NEXT_PUBLIC_NETWORK?.trim().toLowerCase();
if (raw && raw !== "mainnet" && raw !== "testnet") throw new Error('NEXT_PUBLIC_NETWORK must be "mainnet" or "testnet"');
export const IS_TESTNET = raw !== "mainnet";
export const NETWORK_CHAIN_ID = IS_TESTNET ? 11155111 : 1;
