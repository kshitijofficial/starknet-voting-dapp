import { connect } from '@starknet-io/get-starknet';
import { WalletAccount } from 'starknet';
import { useState } from "react"
import RegistrationChecker from "./components/Voter/CheckRegistration"
import VotingStatus from './components/Vote/VoteStatus';
import VotingRightsChecker from './components/Voter/VotingRights';
import VoterRegistration from './components/Voter/RegisterVoter';
import VotingPanel from './components/Vote/Vote';
import './App.css'


function StarkVoteApp() {
  const isWalletConnected = true;
  const connectWallet = async () => {
    try {
     
    } catch (error) {
      console.error("Failed to connect wallet", error);
      alert("Could not connect to wallet. Please check console for details.");
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">StarkVote</h1>
        <p className="app-subtitle">Decentralized Voting Platform</p>
      </header>

      <div className="wallet-connection">
        {isWalletConnected ? (
          <div className="connection-status">
            <div className="status-indicator"></div>
            Wallet Connected
          </div>
        ) : (
          <button className="btn btn-primary" onClick={connectWallet}>
            Connect Wallet
          </button>
        )}
      </div>

      <div className="voting-dashboard">
        <RegistrationChecker />
        <VotingStatus />
        <VotingRightsChecker />
        <VoterRegistration />
        <VotingPanel />
        
      </div>
    </div>
  )
}

export default StarkVoteApp
