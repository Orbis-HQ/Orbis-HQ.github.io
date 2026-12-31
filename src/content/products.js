// One entry per product. `example` uses real output from the bundled sample files.
export default [
  {
    slug: 'pre-billing-controls', img: 'prebill', name: 'Pre-Billing Controls',
    line: 'Catch the billing mistake before the invoice goes out.',
    intro: 'Compares the customer’s purchase order with your sales order and your approved prices, and lists every difference with its value in rupees.',
    for: 'For the people who prepare invoices, and the manager who approves exceptions.',
    example: { figure: '₹3,050', text: 'The cost of one typing slip in our sample order: 25 breakers entered, 20 ordered. The app finds it, and seven other exceptions, before the invoice exists.' },
    steps: [['Import approved prices', 'An approver signs off each price sheet before it is used.'], ['Add the customer PO', 'PDF, Excel or CSV. Columns are matched for you.'], ['Add your order or draft', 'Every line is compared for quantity, rate, discount, unit and item.'], ['Decide each exception', 'Correct it, question it or accept it with a reason. Then clear the order for billing.']],
    does: ['Finds missing, extra and duplicate lines', 'Checks rates and discount limits against approved prices', 'Remembers customer item codes and unit conversions', 'Shows whether an invoice is ready to submit, and what is missing', 'Finds delivered work that was never billed', 'Shows the exact row behind every finding'],
    not: 'It does not calculate GST or change your billing software. Corrections are made there by your team.'
  },
  {
    slug: 'payment-allocation', img: 'payment', name: 'Payment Allocation',
    line: 'Know which invoices every receipt pays.',
    intro: 'Matches bank receipts to open invoices and explains the difference, whether it is TDS, a credit note or a short payment.',
    for: 'For the people who post customer receipts, and the manager who approves the matches.',
    example: { figure: '₹4,000', text: 'Short on a ₹2,36,000 invoice in our sample statement. The app explains it as possible TDS at 2% of the value before GST, and leaves the decision to you.' },
    steps: [['Import open invoices', 'Export them from your ledger, credit notes included.'], ['Import the bank statement', 'Withdrawals are skipped. Credits become receipts to match.'], ['Review the suggestion', 'Each one has a score and the reasons behind it.'], ['Approve and export', 'Enter the approved matches in your accounting software.']],
    does: ['Matches one receipt to several invoices', 'Flags possible duplicates by UTR and amount', 'Learns payer names that differ from the customer name', 'Keeps money that fits no invoice on account, with a note', 'Follows each short payment, with evidence, until it is settled'],
    not: 'It does not connect to your bank or post to your ledger, and it never confirms TDS on its own.'
  },
  {
    slug: 'collection-intelligence', img: 'collection', name: 'Collection Intelligence',
    line: 'Start the day knowing whom to call.',
    intro: 'Turns open receivables into a daily list, most urgent first, and keeps every promise, dispute and follow-up on record.',
    for: 'For the people who follow up payments, and the owner who wants a weekly summary.',
    example: { figure: '119 days', text: 'The age of the oldest invoice at the top of our sample worklist. The app shows the points behind that position and suggests a senior call.' },
    steps: [['Import receivables', 'Use the outstanding report you already export.'], ['Work through the list', 'Customers are ranked by visible rules you can change.'], ['Log what happened', 'A promise, a dispute, no answer. The next date is set for you.'], ['Review the week', 'Export balances, promises kept and broken, and top priorities.']],
    does: ['Explains every priority score', 'Checks promises against the receipts you import', 'Brings a broken promise back to the list', 'Shows ageing for each customer', 'Keeps disputed amounts apart from what you can ask for'],
    not: 'It does not send messages or give credit scores, and it does not claim that a follow-up caused a payment.'
  },
  {
    slug: 'rate-revision-control', img: 'rate', name: 'Rate Revision Control',
    line: 'See old selling rates before they cost you margin.',
    intro: 'Records supplier price changes and shows which selling rates, quotes and orders still depend on the old cost.',
    for: 'For the people who maintain prices, and the manager who approves new costs and rates.',
    example: { figure: '9.09% to −1.82%', text: 'What happened to one customer’s margin in our sample data when the supplier’s rate rose 12% and the selling rate stayed where it was.' },
    steps: [['Import items and rates', 'Your item list with costs, and your current selling rates.'], ['Import the supplier circular', 'Changed rates wait for approval. New codes are mapped once.'], ['Review the impact', 'See margin before and after, for rates and for open orders.'], ['Approve and update', 'Export the approved rates and enter them in your billing software.']],
    does: ['Suggests the rate that keeps the same margin', 'Finds open quotes and orders at old rates', 'Handles start dates in the past and future', 'Respects rates agreed with a customer until a date', 'Keeps a log of who approved what'],
    not: 'It does not set prices by itself or change your billing software. A person proposes each rate and an approver approves it.'
  },
  {
    slug: 'rfq-to-quote', img: 'rfq', name: 'RFQ to Quote',
    line: 'From a messy enquiry to a checked quote.',
    intro: 'Reads an enquiry from email, PDF, Excel or pasted text, finds likely items in your own catalogue and shows what is missing.',
    for: 'For the sales staff who prepare quotes, and the manager who approves them.',
    example: { figure: '30 mA or 100 mA?', text: 'The customer in our sample email asked for a 40A RCCB and left out the sensitivity. The app notices that you stock both, and drafts the question to ask.' },
    steps: [['Import your catalogue', 'Item code, description, brand and price.'], ['Open the enquiry', 'The app separates items from greetings and signatures.'], ['Confirm each match', 'See the evidence and every difference before you choose.'], ['Approve and export', 'Quote in Excel or PDF, with open questions listed separately.']],
    does: ['Understands sizes, ratings, grades, poles and curves', 'Leaves an unclear quantity blank and never assumes one', 'Shows what you last quoted for an item', 'Remembers agreed rates and customer item codes for the next enquiry', 'Tracks quotes won and lost'],
    not: 'It does not choose items by itself or read photos and scans. The technical rules cover electrical items and fasteners.'
  }
];
