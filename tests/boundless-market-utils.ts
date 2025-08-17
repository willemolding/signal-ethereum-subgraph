import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt, Address, Bytes } from "@graphprotocol/graph-ts"
import {
  CallbackFailed,
  Deposit,
  EIP712DomainChanged,
  Initialized,
  OwnershipTransferStarted,
  OwnershipTransferred,
  PaymentRequirementsFailed,
  ProofDelivered,
  ProverSlashed,
  RequestFulfilled,
  RequestLocked,
  RequestSubmitted,
  StakeDeposit,
  StakeWithdrawal,
  Upgraded,
  Upgraded1,
  Withdrawal
} from "../generated/BoundlessMarket/BoundlessMarket"

export function createCallbackFailedEvent(
  requestId: BigInt,
  callback: Address,
  error: Bytes
): CallbackFailed {
  let callbackFailedEvent = changetype<CallbackFailed>(newMockEvent())

  callbackFailedEvent.parameters = new Array()

  callbackFailedEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  callbackFailedEvent.parameters.push(
    new ethereum.EventParam("callback", ethereum.Value.fromAddress(callback))
  )
  callbackFailedEvent.parameters.push(
    new ethereum.EventParam("error", ethereum.Value.fromBytes(error))
  )

  return callbackFailedEvent
}

export function createDepositEvent(account: Address, value: BigInt): Deposit {
  let depositEvent = changetype<Deposit>(newMockEvent())

  depositEvent.parameters = new Array()

  depositEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  depositEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return depositEvent
}

export function createEIP712DomainChangedEvent(): EIP712DomainChanged {
  let eip712DomainChangedEvent = changetype<EIP712DomainChanged>(newMockEvent())

  eip712DomainChangedEvent.parameters = new Array()

  return eip712DomainChangedEvent
}

export function createInitializedEvent(version: BigInt): Initialized {
  let initializedEvent = changetype<Initialized>(newMockEvent())

  initializedEvent.parameters = new Array()

  initializedEvent.parameters.push(
    new ethereum.EventParam(
      "version",
      ethereum.Value.fromUnsignedBigInt(version)
    )
  )

  return initializedEvent
}

export function createOwnershipTransferStartedEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferStarted {
  let ownershipTransferStartedEvent =
    changetype<OwnershipTransferStarted>(newMockEvent())

  ownershipTransferStartedEvent.parameters = new Array()

  ownershipTransferStartedEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferStartedEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferStartedEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createPaymentRequirementsFailedEvent(
  error: Bytes
): PaymentRequirementsFailed {
  let paymentRequirementsFailedEvent =
    changetype<PaymentRequirementsFailed>(newMockEvent())

  paymentRequirementsFailedEvent.parameters = new Array()

  paymentRequirementsFailedEvent.parameters.push(
    new ethereum.EventParam("error", ethereum.Value.fromBytes(error))
  )

  return paymentRequirementsFailedEvent
}

export function createProofDeliveredEvent(
  requestId: BigInt,
  prover: Address,
  fulfillment: ethereum.Tuple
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
  proofDeliveredEvent.parameters.push(
    new ethereum.EventParam(
      "fulfillment",
      ethereum.Value.fromTuple(fulfillment)
    )
  )

  return proofDeliveredEvent
}

export function createProverSlashedEvent(
  requestId: BigInt,
  stakeBurned: BigInt,
  stakeTransferred: BigInt,
  stakeRecipient: Address
): ProverSlashed {
  let proverSlashedEvent = changetype<ProverSlashed>(newMockEvent())

  proverSlashedEvent.parameters = new Array()

  proverSlashedEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  proverSlashedEvent.parameters.push(
    new ethereum.EventParam(
      "stakeBurned",
      ethereum.Value.fromUnsignedBigInt(stakeBurned)
    )
  )
  proverSlashedEvent.parameters.push(
    new ethereum.EventParam(
      "stakeTransferred",
      ethereum.Value.fromUnsignedBigInt(stakeTransferred)
    )
  )
  proverSlashedEvent.parameters.push(
    new ethereum.EventParam(
      "stakeRecipient",
      ethereum.Value.fromAddress(stakeRecipient)
    )
  )

  return proverSlashedEvent
}

export function createRequestFulfilledEvent(
  requestId: BigInt,
  prover: Address,
  fulfillment: ethereum.Tuple
): RequestFulfilled {
  let requestFulfilledEvent = changetype<RequestFulfilled>(newMockEvent())

  requestFulfilledEvent.parameters = new Array()

  requestFulfilledEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  requestFulfilledEvent.parameters.push(
    new ethereum.EventParam("prover", ethereum.Value.fromAddress(prover))
  )
  requestFulfilledEvent.parameters.push(
    new ethereum.EventParam(
      "fulfillment",
      ethereum.Value.fromTuple(fulfillment)
    )
  )

  return requestFulfilledEvent
}

export function createRequestLockedEvent(
  requestId: BigInt,
  prover: Address,
  request: ethereum.Tuple,
  clientSignature: Bytes
): RequestLocked {
  let requestLockedEvent = changetype<RequestLocked>(newMockEvent())

  requestLockedEvent.parameters = new Array()

  requestLockedEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  requestLockedEvent.parameters.push(
    new ethereum.EventParam("prover", ethereum.Value.fromAddress(prover))
  )
  requestLockedEvent.parameters.push(
    new ethereum.EventParam("request", ethereum.Value.fromTuple(request))
  )
  requestLockedEvent.parameters.push(
    new ethereum.EventParam(
      "clientSignature",
      ethereum.Value.fromBytes(clientSignature)
    )
  )

  return requestLockedEvent
}

export function createRequestSubmittedEvent(
  requestId: BigInt,
  request: ethereum.Tuple,
  clientSignature: Bytes
): RequestSubmitted {
  let requestSubmittedEvent = changetype<RequestSubmitted>(newMockEvent())

  requestSubmittedEvent.parameters = new Array()

  requestSubmittedEvent.parameters.push(
    new ethereum.EventParam(
      "requestId",
      ethereum.Value.fromUnsignedBigInt(requestId)
    )
  )
  requestSubmittedEvent.parameters.push(
    new ethereum.EventParam("request", ethereum.Value.fromTuple(request))
  )
  requestSubmittedEvent.parameters.push(
    new ethereum.EventParam(
      "clientSignature",
      ethereum.Value.fromBytes(clientSignature)
    )
  )

  return requestSubmittedEvent
}

export function createStakeDepositEvent(
  account: Address,
  value: BigInt
): StakeDeposit {
  let stakeDepositEvent = changetype<StakeDeposit>(newMockEvent())

  stakeDepositEvent.parameters = new Array()

  stakeDepositEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  stakeDepositEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return stakeDepositEvent
}

export function createStakeWithdrawalEvent(
  account: Address,
  value: BigInt
): StakeWithdrawal {
  let stakeWithdrawalEvent = changetype<StakeWithdrawal>(newMockEvent())

  stakeWithdrawalEvent.parameters = new Array()

  stakeWithdrawalEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  stakeWithdrawalEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return stakeWithdrawalEvent
}

export function createUpgradedEvent(version: BigInt): Upgraded {
  let upgradedEvent = changetype<Upgraded>(newMockEvent())

  upgradedEvent.parameters = new Array()

  upgradedEvent.parameters.push(
    new ethereum.EventParam(
      "version",
      ethereum.Value.fromUnsignedBigInt(version)
    )
  )

  return upgradedEvent
}

export function createUpgraded1Event(implementation: Address): Upgraded1 {
  let upgraded1Event = changetype<Upgraded1>(newMockEvent())

  upgraded1Event.parameters = new Array()

  upgraded1Event.parameters.push(
    new ethereum.EventParam(
      "implementation",
      ethereum.Value.fromAddress(implementation)
    )
  )

  return upgraded1Event
}

export function createWithdrawalEvent(
  account: Address,
  value: BigInt
): Withdrawal {
  let withdrawalEvent = changetype<Withdrawal>(newMockEvent())

  withdrawalEvent.parameters = new Array()

  withdrawalEvent.parameters.push(
    new ethereum.EventParam("account", ethereum.Value.fromAddress(account))
  )
  withdrawalEvent.parameters.push(
    new ethereum.EventParam("value", ethereum.Value.fromUnsignedBigInt(value))
  )

  return withdrawalEvent
}
