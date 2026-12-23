# ExportQuote

Open index.html in a browser. No installation, account or network connection is needed. All values are illustrative. Replace every sample input before using the estimate. Use one product per calculation and allocate joint costs only once across a mixed shipment.

Enter net saleable kilograms, INR per USD, INR purchase and packing per kilogram, total INR origin expenses and target profit as a percentage of sales. CIF adds the entered USD freight and insurance totals. Other expenses are excluded unless entered. The rate is manual.

Unit USD = total USD cost / kilograms / (1 - margin / 100), rounded upward to cents. Profit in INR uses that rounded price. With the default figures, FOB is $9.47/kg and CIF is $9.69/kg.

The CSV includes internal costs and profit. Keep it private. Changes are held in memory until reset or reload.

## Development

Run node test.cjs from this directory with Node.js 18 or newer. The tests cover arithmetic, not browser controls. Contributions with a reproducible case and a test are welcome. Never include real customer data in issues.
