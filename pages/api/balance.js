import Web3 from 'web3';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  try {
    const { privateKey, rpcUrl } = req.body;
    const w3 = new Web3(new Web3.providers.HttpProvider(rpcUrl));
    const account = w3.eth.accounts.privateKeyToAccount(privateKey);
    const sender = account.address;

    const balance = await w3.eth.getBalance(sender);
    return res.status(200).json({ balance: w3.utils.fromWei(balance, 'ether') });
  } catch (error) {
    console.error('Balance API Error:', error.message);
    return res.status(500).json({ message: 'Internal Server Error: ' + error.message });
  }
}