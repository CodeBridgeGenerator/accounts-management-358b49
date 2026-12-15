const chartAccounts = require("./chartAccounts/chartAccounts.service.js");
const customers = require("./customers/customers.service.js");
const products = require("./products/products.service.js");
const quotations = require("./quotations/quotations.service.js");
const invoices = require("./invoices/invoices.service.js");
const payments = require("./payments/payments.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(chartAccounts);
  app.configure(customers);
  app.configure(products);
  app.configure(quotations);
  app.configure(invoices);
  app.configure(payments);
    // ~cb-add-configure-service-name~
};
