import { BigInt, Bytes } from "@graphprotocol/graph-ts"
import {
  BoundlessMarket,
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
import { ExampleEntity } from "../generated/schema"

export function handleCallbackFailed(event: CallbackFailed): void {
  // Entities can be loaded from the store using an ID; this ID
  // needs to be unique across all entities of the same type
  const id = event.transaction.hash.concat(
    Bytes.fromByteArray(Bytes.fromBigInt(event.logIndex))
  )
  let entity = ExampleEntity.load(id)

  // Entities only exist after they have been saved to the store;
  // `null` checks allow to create entities on demand
  if (!entity) {
    entity = new ExampleEntity(id)

    // Entity fields can be set using simple assignments
    entity.count = BigInt.fromI32(0)
  }

  // BigInt and BigDecimal math are supported
  entity.count = entity.count + BigInt.fromI32(1)

  // Entity fields can be set based on event parameters
  entity.requestId = event.params.requestId
  entity.callback = event.params.callback

  // Entities can be written to the store with `.save()`
  entity.save()

  // Note: If a handler doesn't require existing field values, it is faster
  // _not_ to load the entity from the store. Instead, create it fresh with
  // `new Entity(...)`, set the fields that should be updated and save the
  // entity back to the store. Fields that were not set or unset remain
  // unchanged, allowing for partial updates to be applied.

  // It is also possible to access smart contracts from mappings. For
  // example, the contract that has emitted the event can be connected to
  // with:
  //
  // let contract = Contract.bind(event.address)
  //
  // The following functions can then be called on this contract to access
  // state variables and other data:
  //
  // - contract.ASSESSOR_ID(...)
  // - contract.DEFAULT_MAX_GAS_FOR_VERIFY(...)
  // - contract.ERC1271_MAX_GAS_FOR_CHECK(...)
  // - contract.MARKET_FEE_BPS(...)
  // - contract.SLASHING_BURN_BPS(...)
  // - contract.STAKE_TOKEN_CONTRACT(...)
  // - contract.UPGRADE_INTERFACE_VERSION(...)
  // - contract.VERIFIER(...)
  // - contract.VERSION(...)
  // - contract.balanceOf(...)
  // - contract.balanceOfStake(...)
  // - contract.eip712Domain(...)
  // - contract.eip712DomainSeparator(...)
  // - contract.fulfill(...)
  // - contract.fulfillAndWithdraw(...)
  // - contract.imageInfo(...)
  // - contract.owner(...)
  // - contract.pendingOwner(...)
  // - contract.priceAndFulfill(...)
  // - contract.priceAndFulfillAndWithdraw(...)
  // - contract.proxiableUUID(...)
  // - contract.requestDeadline(...)
  // - contract.requestIsFulfilled(...)
  // - contract.requestIsLocked(...)
  // - contract.requestIsSlashed(...)
  // - contract.requestLockDeadline(...)
  // - contract.requestLocks(...)
  // - contract.submitRootAndFulfill(...)
  // - contract.submitRootAndFulfillAndWithdraw(...)
  // - contract.submitRootAndPriceAndFulfill(...)
  // - contract.submitRootAndPriceAndFulfillAndWithdraw(...)
}

export function handleDeposit(event: Deposit): void {}

export function handleEIP712DomainChanged(event: EIP712DomainChanged): void {}

export function handleInitialized(event: Initialized): void {}

export function handleOwnershipTransferStarted(
  event: OwnershipTransferStarted
): void {}

export function handleOwnershipTransferred(event: OwnershipTransferred): void {}

export function handlePaymentRequirementsFailed(
  event: PaymentRequirementsFailed
): void {}

export function handleProofDelivered(event: ProofDelivered): void {}

export function handleProverSlashed(event: ProverSlashed): void {}

export function handleRequestFulfilled(event: RequestFulfilled): void {}

export function handleRequestLocked(event: RequestLocked): void {}

export function handleRequestSubmitted(event: RequestSubmitted): void {}

export function handleStakeDeposit(event: StakeDeposit): void {}

export function handleStakeWithdrawal(event: StakeWithdrawal): void {}

export function handleUpgraded(event: Upgraded): void {}

export function handleUpgraded1(event: Upgraded1): void {}

export function handleWithdrawal(event: Withdrawal): void {}
