use starknet::ContractAddress;
use starknet::get_caller_address;
//What is TContractState with ref self and @?
/*
------------------------------------------------------------
🧩 IVote Interface Notes

- `TContractState`: Generic type representing the contract’s storage.
- `ref self: TContractState`: Mutable reference → can modify storage.
  (Similar to `&mut self` in Rust.)
- `self: @TContractState`: Immutable reference → read-only access.
  (Similar to `&self` in Rust.)

Use `ref self` for functions that change state,
and `@self` for functions that only read state.
------------------------------------------------------------
*/

#[starknet::interface]
trait IVote<TContractState> {
    fn register_voter(ref self: TContractState, voter: ContractAddress);
    fn vote(ref self: TContractState, vote_choice: u8);
    fn get_vote_status(self: @TContractState) -> (u32, u32, u32, u32);
    fn voter_can_vote(self: @TContractState, voter: ContractAddress) -> bool;
    fn is_voter_registered(self: @TContractState, voter: ContractAddress) -> bool;
}

#[starknet::contract]
mod Vote { 
    use super::ContractAddress;
    use super::get_caller_address;
    use starknet::storage::{Map, StorageMapReadAccess, StorageMapWriteAccess, StoragePointerReadAccess, StoragePointerWriteAccess};
    
    #[storage]
    struct Storage {
        // Mapping from voter address to whether they have voted
        has_voted: Map<ContractAddress, bool>,
        // Mapping from voter address to their vote choice (0 = No, 1 = Yes)
        votes: Map<ContractAddress, u8>,
        // Total votes for Yes
        yes_votes: u32,
        // Total votes for No
        no_votes: u32,
        // Total registered voters
        total_voters: u32,
        // Mapping from voter address to whether they are registered
        registered_voters: Map<ContractAddress, bool>,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    enum Event {
        VoterRegistered: VoterRegistered,
        VoteCast: VoteCast,
    }

    #[derive(Drop, starknet::Event)]
    struct VoterRegistered {
        voter: ContractAddress,
    }

    #[derive(Drop, starknet::Event)]
    struct VoteCast {
        voter: ContractAddress,
        choice: u8,
    }
    
     #[abi(embed_v0)]
    impl VoteImpl of super::IVote<ContractState> {
               /// Register a new voter
        fn register_voter(ref self: ContractState, voter: ContractAddress) {
            // Check if voter is already registered
            let is_registered = self.registered_voters.read(voter);
            assert(!is_registered, 'Voter already registered');
            
            // Register the voter
            self.registered_voters.write(voter, true);
            self.total_voters.write(self.total_voters.read() + 1);
            
            // Emit event
            self.emit(VoterRegistered { voter });
        }

            /// Get the current vote status
        fn get_vote_status(self: @ContractState) -> (u32, u32, u32, u32) {
            let yes_votes = self.yes_votes.read();
            let no_votes = self.no_votes.read();
            let total_votes = yes_votes + no_votes;
            let total_voters = self.total_voters.read();
            
            (yes_votes, no_votes, total_votes, total_voters)
        }

             /// Check if a voter is registered
        fn is_voter_registered(self: @ContractState, voter: ContractAddress) -> bool {
            self.registered_voters.read(voter)
        }
        
           /// Check if a voter can vote (registered and hasn't voted yet)
        fn voter_can_vote(self: @ContractState, voter: ContractAddress) -> bool {
            let is_registered = self.registered_voters.read(voter);
            let has_voted = self.has_voted.read(voter);
            
            is_registered && !has_voted
        }
        
             /// Cast a vote (0 = No, 1 = Yes)
        fn vote(ref self: ContractState, vote_choice: u8) {
            let caller = get_caller_address();
            
            // Validate vote choice
            assert(vote_choice == 0 || vote_choice == 1, 'Invalid vote choice');
            
            // Check if caller is registered
            let is_registered = self.registered_voters.read(caller);
            assert(is_registered, 'Voter not registered');
            
            // Check if caller has already voted
            let has_voted = self.has_voted.read(caller);
            assert(!has_voted, 'USER_ALREADY_VOTED');
            
            // Record the vote
            self.votes.write(caller, vote_choice);
            self.has_voted.write(caller, true);
            
            // Update vote counts
            if vote_choice == 1 {
                self.yes_votes.write(self.yes_votes.read() + 1);
            } else {
                self.no_votes.write(self.no_votes.read() + 1);
            }
            
            // Emit event
            self.emit(VoteCast { voter: caller, choice: vote_choice });
        }

    }
    
}