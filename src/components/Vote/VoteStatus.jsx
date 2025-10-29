import { useState, useEffect } from "react";
import { Contract } from 'starknet';
import voteAbi from "../../abi/voteAbi.json"
import { CONTRACT_ADDRESS } from "../../constants/contractAddress";

const VotingStatus = ({ account }) => {
   
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const voteStatus = true;
    const fetchVoteStatus = async () => {
        if (!account) {
            setErrorMessage("Please connect your wallet first");
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);
        try {
           
        
         
        } catch (error) {
            console.error("❌ Error fetching vote status:", error);
            setErrorMessage(`Failed to fetch vote status: ${error.message || 'Unknown error'}`);
        } finally {
            setIsLoading(false);
        }
    };

    // Auto-fetch when account is connected
    useEffect(() => {
        if (account && !hasChecked) {
            fetchVoteStatus();
        }
    }, [account]);

    return (
        <div className="voting-card">
            <div className="card-header">
                <div className="card-icon">📊</div>
                <h3 className="card-title">Voting Status</h3>
            </div>
            <p className="card-description">
                View the current status of the voting process
            </p>

            {voteStatus !== null && (
                <div className="status-display status-success">
                    <strong>Vote Results:</strong>
                    <div style={{ marginTop: '0.5rem', fontSize: '0.9em' }}>
                        <div>✅ Yes Votes: 1</div>
                        <div>❌ No Votes: 4</div>
                        <div style={{ marginTop: '0.5rem', fontWeight: 'bold' }}>
                            Total Votes Cast: 2
                        </div>
                        <div style={{ fontSize: '0.85em', color: 'var(--text-muted)' }}>
                            Total Registered Voters: 5
                        </div>
                    </div>
                </div>
            )}

            {errorMessage && (
                <div className="status-display status-error">
                    {errorMessage}
                </div>
            )}

            <button
                className={`btn ${isLoading ? 'btn-loading' : 'btn-secondary'}`}
                onClick={fetchVoteStatus}
                disabled={isLoading || !account}
            >
                {isLoading ? 'Loading...' : 'Refresh Status'}
            </button>
        </div>
    );
};

export default VotingStatus;