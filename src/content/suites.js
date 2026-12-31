// The four products, by title. Each one is delivered by the Windows apps listed in `apps` (slugs from products.js).
import apps from './products.js';

const list = [
  {
    id: 'revenue-leakage', img: 'rate', name: 'Revenue Leakage Detection',
    line: 'Find the work you delivered and never billed.',
    intro: 'Compares deliveries and purchase order changes with your invoices, and your selling rates with the latest approved costs. Every finding shows its source and its value, and your team decides whether it can be billed.',
    apps: ['pre-billing-controls', 'rate-revision-control']
  },
  {
    id: 'invoice-disputes', img: 'prebill', name: 'Invoice Rejection & Dispute Prevention',
    line: 'Fix the invoice before the customer sends it back.',
    intro: 'Checks each invoice against the purchase order, the delivery and that customer’s own requirements, then marks it Ready, Needs review or Blocked. Finance approves the submission pack.',
    apps: ['pre-billing-controls']
  },
  {
    id: 'short-payments', img: 'payment', name: 'Short-Payment & Deduction Intelligence',
    line: 'Know why a customer paid less, and what to do next.',
    intro: 'Matches receipts to invoices, reads payment advices and turns each short payment into a case with evidence, an owner and a result. Only checked balances go to the collection list.',
    apps: ['payment-allocation', 'collection-intelligence']
  },
  {
    id: 'commercial-memory', img: 'rfq', name: 'Customer-Specific Commercial Memory',
    line: 'Remember what you agreed with each customer.',
    intro: 'Keeps agreed rates, item codes, payment terms and document rules with their source, dates and approver. It is built into all five apps, and a rule is used only after someone approves it.',
    apps: ['rfq-to-quote', 'rate-revision-control', 'pre-billing-controls', 'payment-allocation', 'collection-intelligence']
  }
];
export default list.map(s => ({ ...s, apps: s.apps.map(slug => apps.find(a => a.slug === slug)) }));
