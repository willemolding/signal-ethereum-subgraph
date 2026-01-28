import { Bytes, crypto, ethereum, log } from "@graphprotocol/graph-ts"
import {
  ProofDelivered,
} from "../generated/BoundlessMarket/BoundlessMarket"
import { SignalEthereumProof } from "../generated/schema"
import { SIGNAL_ETHEREUM_IMAGE_ID } from "./constants"

export function handleProofDelivered(event: ProofDelivered): void {

    if (event.params.fulfillment.fulfillmentDataType != 1) { // Must be FulfillmentDataType.ImageIdAndJournal
      return;
    }

    let decodedFulfillment = ethereum.decode('(bytes32,bytes)', event.params.fulfillment.fulfillmentData);
    if (decodedFulfillment == null) {
      log.warning('Failed to decode fulfillment data for tx {}', [event.transaction.hash.toHexString()]);
      return;
    }
    let imageIdAndJournal = decodedFulfillment.toTuple();
    let imageId = imageIdAndJournal[0].toBytes()
    let journalBytes = imageIdAndJournal[1].toBytes()

    if (imageId != SIGNAL_ETHEREUM_IMAGE_ID) {
      return;
    }

    let decodedJournal = ethereum.decode('(u64,bytes32,u64,bytes32,u64,bytes32,u64,bytes32,u64)', journalBytes);
    if (decodedJournal == null) {
      log.warning('Failed to decode journal data for tx {}', [event.transaction.hash.toHexString()]);
      return;
    }
    let journal = decodedJournal.toTuple();

    let seal = event.params.fulfillment.seal
    let id = Bytes.fromByteArray(crypto.keccak256(seal))
    if (SignalEthereumProof.load(id) != null) {
      return  // Already indexed
    }

    let proof = new SignalEthereumProof(id)
    proof.preState = Bytes.fromUint8Array(journalBytes.slice(0, 128)) // first four fields only
    proof.postState = Bytes.fromUint8Array(journalBytes.slice(128, 256)) // next four fields only

    proof.finalizedSlot = journal[8].toBigInt()

    proof.journalData = journalBytes
    proof.seal = seal
    proof.save()
}