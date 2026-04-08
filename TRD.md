Time-Off Microservice TRD
Problem Statement

I’m building a time-off service that sits alongside ExampleHR. While ExampleHR handles the employee-facing workflows, the HCM system is still the source of truth for employee data and leave rules.

The main challenge here is keeping local balances accurate and consistent while still supporting a smooth request and approval workflow. Even though HCM does validation, I don’t want to fully trust it — so this service applies its own defensive checks to avoid bad or stale data.

Goals
Handle the full lifecycle of a time-off request (create → approve/reject).
Keep employee leave balances in sync with HCM.
Validate everything defensively (don’t assume upstream is always correct).
Make the system predictable and easy to test.
Non-goals
Payroll-related logic.
Complex authorization (kept out of scope for now).
Enterprise-level workflow orchestration.
API Design (REST)
POST /balances/upsert

Used for real-time updates from HCM or manual corrections.

POST /balances/batch-sync

Used for bulk updates (like yearly resets or large sync jobs).

GET /balances/:employeeId/:locationId

Returns the current balance for a given employee and location.

POST /timeoff-requests

Creates a new request.
Includes:

Local balance validation
HCM validation (defensive check)
Idempotency handling
PATCH /timeoff-requests/:requestId/decision

Used by managers to approve or reject a request.
Also finalizes balance updates.

Data Model
balances
employeeId, locationId (composite key)
availableDays
reservedDays
updatedAt
time_off_requests
employeeId, locationId, days
status: PENDING | APPROVED | REJECTED
rejectionReason
idempotencyKey (unique)
createdAt, updatedAt
Core Lifecycle
Employee submits a time-off request.
I validate the request against local balances.
I call HCM as a secondary validation step.
If everything looks good:
Deduct from availableDays
Add to reservedDays
Save request as PENDING
When manager decides:
Approve:
Reduce reservedDays
Mark request as APPROVED
Reject:
Move days back to availableDays
Reduce reservedDays
Mark request as REJECTED
Sync Strategy

I’m using a hybrid approach:

Real-time updates via upsert endpoint
Batch sync for large refresh events

Even with HCM syncing, I still validate locally to avoid edge cases or inconsistencies.

Failure Handling
Idempotency keys prevent duplicate requests during retries.
If balance is insufficient → return 400.
If employee/location doesn’t exist → return 404 or 400.
Requests can only be decided once — repeated decisions are rejected.
Alternatives Considered
Event-driven (outbox + async projection)
Pros: scalable, replayable
Cons: too heavy for this scope
Distributed transactions with HCM
Pros: strong consistency
Cons: unrealistic in real-world enterprise systems
Final choice

I went with a simple, defensive local model + sync APIs + idempotent writes.
It’s easier to reason about, test, and explain.

Testing Strategy
Integration tests using in-memory SQLite
End-to-end workflow tests (create → approve/reject)
Idempotency retry tests
Negative tests for insufficient balance
Batch sync validation tests
Operational Notes

SQLite is enough for now since this is focused on correctness and testability.

If I were taking this to production, I’d add:

Optimistic locking (versioning)
Background reconciliation jobs
Distributed tracing
Proper auth and audit logging