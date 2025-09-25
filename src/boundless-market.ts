import { BigInt, Bytes, ethereum } from "@graphprotocol/graph-ts"
import {
  ProofDelivered,
} from "../generated/BoundlessMarket/BoundlessMarket"
import { SignalEthereumProof } from "../generated/schema"
import { SIGNAL_ETHEREUM_IMAGE_ID } from "./constants"

export function handleProofDelivered(event: ProofDelivered): void {
    if (event.params.fulfillment.imageId != SIGNAL_ETHEREUM_IMAGE_ID) {
      return;
    }

    let proof = new SignalEthereumProof(Bytes.fromByteArray(Bytes.fromBigInt(event.params.requestId)))
    
    let journalBytes = event.params.fulfillment.journal
    let journal = ethereum.decode('(u64,bytes32,u64,bytes32,u64,bytes32,u64,bytes32)', journalBytes)!.toTuple();

    proof.preStateCurrentJustifiedEpoch = journal[0].toBigInt()
    proof.preStateCurrentJustifiedRoot = journal[1].toBytes()

    proof.preStateFinalizedEpoch = journal[2].toBigInt()
    proof.preStateFinalizedRoot = journal[3].toBytes()

    proof.postStateCurrentJustifiedEpoch = journal[4].toBigInt()
    proof.postStateCurrentJustifiedRoot = journal[5].toBytes()

    proof.postStateFinalizedEpoch = journal[6].toBigInt()
    proof.postStateFinalizedRoot = journal[7].toBytes()

    proof.seal = event.params.fulfillment.seal
    proof.save()
}