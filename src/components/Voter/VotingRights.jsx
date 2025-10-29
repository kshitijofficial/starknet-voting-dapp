import { useState, useEffect } from "react";
import { Contract } from 'starknet';
import voteAbi from "../../abi/voteAbi.json"
import { CONTRACT_ADDRESS } from "../../constants/contractAddress";

const VotingRightsChecker = ({ account }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const votingRights = true;
    const hasChecked = true;
    const checkVotingRights = async () => {
        if (!account) {
            setErrorMessage("Please connect your wallet first");
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);
        try {
           
        } catch (error) {
            console.error("Error checking voting rights:", error);
            setErrorMessage("Failed to check voting rights. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="voting-card">
            <div className="card-header">
                <div className="card-icon">🗿</div>
                <h3 className="card-title">Voting Rights</h3>
            </div>
            <p className="card-description">
                Verify if you have the right to cast a vote
            </p>

            {votingRights !== null && (
                <div className={`status-display ${votingRights ? 'status-success' : 'status-error'
                    }`}>
                    {votingRights ?
                        '✅ You can vote' :
                        '❌ You cannot vote at this time'
                    }
                </div>
            )}

            {errorMessage && (
                <div className="status-display status-error">
                    {errorMessage}
                </div>
            )}

            <button
                className={`btn ${isLoading ? 'btn-loading' : 'btn-secondary'}`}
                onClick={checkVotingRights}
                disabled={isLoading || !account}
            >
                {isLoading ? 'Checking...' : 'Check Voting Rights'}
            </button>
        </div>
    );
};

export default VotingRightsChecker;