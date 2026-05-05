==============================||
Architecture Overview
==============================||
This system is designed using Domain-Driven Design principles with clear bounded contexts:
- Product
- Order
- Payment
- Wallet
Each context is isolated and communicates through domain events, enabling loose coupling and extensibility.

==============================||
Payment Strategy
==============================||
Paying an order via external providers is fundamentally different from paying via the internal wallet.
There are generally two approaches:

1) Charge the wallet via external providers, then pay orders using the wallet
2) Pay orders directly using external providers

NOTICE: Supporting split payments (wallet + providers) introduces significant complexity in:
- Business logic
- Concurrency handling
- Partial failure scenarios

<< To keep the system reliable and maintainable, I chose a single-source payment strategy per attempt >>


==============================||
Order & Payment Flow
==============================||
1. Order Creation
The Order context creates an order with status: PENDING
It publishes an OrderCreated event

2. Wallet Payment Attempt
The Wallet context subscribes to OrderCreated

It attempts to pay the order using the wallet balance
*** If wallet balance is sufficient:
	Deduct balance using a database transaction
	Publish:
	OrderPaid {
      	  commit: true,
  	  source: WALLET,
  	  reference: orderId
	}


*** If wallet balance is insufficient:
	Publish:
	OrderPaid {
	  commit: false,
	  source: WALLET
	}
	
	
3. Order Reaction
The Order context subscribes to OrderPaidEvent

Condition	                   |	Action
-----------------------------------+-------------------------
commit = true && source = wallet   |	Mark order as PAID
commit = false && source = wallet  |	Move order to PROCESSING


4. External Payment Flow
The Payment context subscribes to failed wallet payments
It starts the provider-based payment flow


==============================||
Provider Architecture
==============================||

The payment system is designed to be extensible via abstraction.

A port (interface) is defined in the Payment context
Each provider implements this interface in the infrastructure layer
This follows the Adapter pattern

Adding a new provider:
Implement the interface
Register it in the infrastructure layer
<<No changes required in core logic>>


==============================||
Provider Selection Strategy
==============================||

Providers are resolved via a factory
Sorted by priority
Executed sequentially
Flow:
Try provider with highest priority
	If success ------------------------> emit success event
	If failure ------------------------> try next provider
	If unknown (e.g. timeout) ---------> stop retry chain
	If all fail -----------------------> emit failure event

Event Handling
*** Success:
	emit OrderPaid {
	  commit: true,
	  source: provider,
	  reference: orderId
	}


*** Unknown (e.g. network failure):
		Do not proceed to next provider and Wait for reconciliation

*** Final Failure:
	OrderPaid {
	  commit: false,
	  source: PROVIDER
	}
	
The Order context subscribes to OrderPaidEvent

Condition	                   |	Action
-----------------------------------+-------------------------
commit = true && source = provider |	Mark order as PAID
commit = false && source = provider|	Move order to FAILED



==============================||
Background Workers
==============================||

Two background workers ensure consistency:

1. Order Reconciliation Worker
Handles orders stuck in:
- PROCESSING
- INITIATED

Action:
Re-check payment status from Wallet and Payment systems


2. Payment Reconciliation Worker
Handles payments in UNKNOWN state

Action:
Calls provider.inquiry() to determine final status


==============================||
Idempotency & Consistency
==============================||

To prevent double spending and ensure idempotency, unique constraints are enforced:

Wallet
wallet_transactions.reference = orderId (UNIQUE) -----> Each order can be paid from wallet at most once

Payment Providers
payments.reference = orderId (UNIQUE) -----> Each order can be paid via providers at most once

==============================||
Key Design Decisions
==============================||

- Event-driven communication between bounded contexts
- No direct coupling between domains
- Transaction safety using database-level guarantees
- Provider extensibility via ports/adapters
- Idempotency enforced at database level
- Background reconciliation for eventual consistency
