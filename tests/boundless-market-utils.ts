import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt, Address, Bytes } from "@graphprotocol/graph-ts"
import {
  ProofDelivered,
} from "../generated/BoundlessMarket/BoundlessMarket"

export function createProofDeliveredEvent(
  requestId: BigInt,
  prover: Address,
  requestDigest: Bytes,
  claimDigest: Bytes,
  fulfillmentDataType: i32,
  fulfillmentData: Bytes,
  seal: Bytes
): ProofDelivered {
  let proofDeliveredEvent = changetype<ProofDelivered>(newMockEvent())

  proofDeliveredEvent.parameters = new Array()

  proofDeliveredEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  proofDeliveredEvent.parameters.push(
    new ethereum.EventParam("prover", ethereum.Value.fromAddress(prover))
  )

  let fulfillment = new ethereum.Tuple()
  fulfillment.push(ethereum.Value.fromUnsignedBigInt(requestId))
  fulfillment.push(ethereum.Value.fromBytes(requestDigest))
  fulfillment.push(ethereum.Value.fromBytes(claimDigest))
  fulfillment.push(ethereum.Value.fromI32(fulfillmentDataType))
  fulfillment.push(ethereum.Value.fromBytes(fulfillmentData))
  fulfillment.push(ethereum.Value.fromBytes(seal))

  proofDeliveredEvent.parameters.push(
    new ethereum.EventParam(
      "fulfillment",
      ethereum.Value.fromTuple(fulfillment)
    )
  )

  return proofDeliveredEvent
}