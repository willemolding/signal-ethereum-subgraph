import { BigInt, Bytes, ethereum } from "@graphprotocol/graph-ts"
import {
  ProofDelivered,
} from "../generated/BoundlessMarket/BoundlessMarket"
import { SignalEthereumProof } from "../generated/schema"
import { SIGNAL_ETHEREUM_IMAGE_ID } from "./constants"

export function handleProofDelivered(event: ProofDelivered): void {

    if (event.params.fulfillment.fulfillmentDataType != 1) { // Must be FulfillmentDataType.ImageIdAndJournal
      return;
    }

    let imageIdAndJournal = ethereum.decode('(bytes32,bytes)', event.params.fulfillment.fulfillmentData)!.toTuple();
    let imageId = imageIdAndJournal[0].toBytes()
    let journalBytes = imageIdAndJournal[1].toBytes()

    if (imageId != SIGNAL_ETHEREUM_IMAGE_ID) {
      return;
    }

    let proof = new SignalEthereumProof(Bytes.fromByteArray(Bytes.fromBigInt(event.params.requestId)))
    
    let journal = ethereum.decode('(u64,bytes32,u64,bytes32,u64,bytes32,u64,bytes32,u64)', journalBytes)!.toTuple();

    proof.preStateCurrentJustifiedEpoch = journal[0].toBigInt()
    proof.preStateCurrentJustifiedRoot = journal[1].toBytes()

    proof.preStateFinalizedEpoch = journal[2].toBigInt()
    proof.preStateFinalizedRoot = journal[3].toBytes()

    proof.postStateCurrentJustifiedEpoch = journal[4].toBigInt()
    proof.postStateCurrentJustifiedRoot = journal[5].toBytes()

    proof.postStateFinalizedEpoch = journal[6].toBigInt()
    proof.postStateFinalizedRoot = journal[7].toBytes()

    proof.finalizedSlot = journal[8].toBigInt()

    proof.journalData = journalBytes
    proof.seal = event.params.fulfillment.seal
    proof.save()
}