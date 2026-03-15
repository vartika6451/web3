// const { getAssociatedTokenAddress } = require("@solana/spl-token");
// const { PublicKey } = require("@solana/web3.js");

// async function main() {

//     const owner = new PublicKey("7xd8eeEmhShJCj3jKZAmuJgBUTm9gUw8JLSMVZTkajQc");
//     const mint = new PublicKey("Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB");

//     const address = await getAssociatedTokenAddress(
//         mint,
//         owner
//     );

//     console.log("ATA:", address.toBase58());
// }

// main();

import {Connection , Keypair, LAMPORTS_PER_SOL } from "@solana/web3.js"

async function main() {
const kp = Keypair.generate();
//how would you send this keypair(1 sol) of an airdrop
// can you airdrop on mainnet ? no
// can you airdrop on devnet ? yes
    const connection = new Connection("https://api.devnet.solana.com");
    await connection.requestAirdrop(kp.publicKey, LAMPORTS_PER_SOL*0.1);

    const balance  = connection.getBalance(kp.publicKey);
    console.log("Balance:" + balance);
}

main();
