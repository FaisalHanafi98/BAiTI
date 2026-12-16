# P20 — Transparency ledger (dependent, not executable)

> **Status: PLANNED — NOT EXECUTABLE.** This is a scope placeholder, not a work
> order. P20 needs opening balances, posting rules and approval thresholds that
> the committee has not decided. Do not start it before P19 is verified and the
> decisions below are recorded.

**Objective**: A verified resident can see an honest, redacted summary of the
association's funds, approved expenses and reconciliation status; a treasurer
can post and reconcile cash without rewriting history.

**Dependencies**: P19 (verified parties, effective liability, bills, credits),
an approved chart of funds, an evidenced opening balance with an as-of date, and
the committee's expense-approval rule. P18 restore/backup evidence should exist
before real financial data is loaded.

## Proposed scope

- `funds` with `name`, `currency`, `opening_balance`, `opening_as_of` and a
  status.
- `payment_fund_allocations`: one payment can be split across funds; the total
  allocation must equal the payment.
- `expenses` with `status` (`DRAFT`, `APPROVED`, `PAID`, `VOID`), an approver and
  an optional receipt document.
- `expense_payments` and `fund_transfers`: cash movements, append-only.
- `fund_reconciliations`: recorded versus checked balance, reviewer and as-of
  date.
- P20 extends the `document_objects.purpose` CHECK with `EXPENSE_RECEIPT`; it
  does not create a second storage mechanism.
- A resident projection that shows fund totals, approved expenses, paid
  expenses, reconciliation age and redacted payee/evidence.

## Rules that must be decided first

1. The opening balance for each fund, its as-of date and the evidence.
2. Whether the books are cash-basis or accrual; P20 should present cash.
3. Who may approve an expense, at what threshold, and whether two approvers are
   required.
4. How a payment is allocated when the payer does not choose a fund.
5. What an ordinary resident may see: fund totals only, expense categories, or
   line items with redacted payees.
6. How a void or correction is represented without deleting the original.
7. The retention period for receipts and the access rule for personal data.

## Explicitly out of scope

- Bank feeds, FPX/DuitNow checkout and gateway reconciliation (P19 keeps manual
  payments).
- Budgeting, reserve forecasting, arrears automation and collection campaigns.
- Payroll, tax filings, audited financial statements or a full general ledger.
- Any inference of opening balances from the first month's cash.

## Acceptance shape (for the later work order)

- A synthetic opening balance plus one payment, one approved unpaid expense and
  one paid expense reconcile to a stated fund balance.
- An approved-but-unpaid expense is not a cash outflow.
- A payment allocation cannot exceed the payment or double-count a fund.
- A resident sees no payee bank details, receipt images or private notes.
- Cross-tenant and foreign-object access is a neutral `404`.
- The original posting survives every correction; no endpoint deletes a ledger
  row.

A full P20 packet should be written only after the seven decisions above are
answered and P19's bill/credit model is stable.
