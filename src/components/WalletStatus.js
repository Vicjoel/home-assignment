import React, { useState, useEffect } from "react";

const WalletStatus = () => {// add a comment
// updated for PR fix
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const checkWallet = async () => {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({
          method: "eth_accounts",
        });

        if (accounts.length > 0) {
          setAccount(accounts[0]);
        }
      }
    };

    checkWallet();
  }, []);

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("Install MetaMask");
        return;
      }

      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAccount(accounts[0]);
    } catch (err) {
      setAccount(null);
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
  };

  const truncate = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : "";

  return (
    <div style={{ padding: "20px" }}>
      <h2>Wallet Status</h2>

      {account ? (
        <>
          <p>{truncate(account)}</p>
          <span style={{ color: "green" }}>Connected</span>

          <br /><br />
          <button onClick={disconnectWallet}>Disconnect</button>
        </>
      ) : (
        <>
          <span style={{ color: "red" }}>Not Connected</span>

          <br /><br />
          <button onClick={connectWallet}>Connect Wallet</button>
        </>
      )}
    </div>
  );
};

export default WalletStatus;