const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("payments service", async () => {
  let thisService;
  let paymentCreated;
  let usersServiceResults;
  let users;

  const customersCreated = await app.service("customers").Model.create({"reference":"new value","invoice":"parentObjectId","customer":"parentObjectId","name":"new value","email":"new value","phone":"new value","billingAddress":"new value","taxNumber":"new value","paymentTerms":"new value","active":true});
const quotationsCreated = await app.service("quotations").Model.create({"reference":"new value","invoice":"parentObjectId","customer":"parentObjectId","name":"new value","email":"new value","phone":"new value","billingAddress":"new value","taxNumber":"new value","paymentTerms":"new value","active":true,"quotation":"parentObjectId","quoteDate":"2026-12-15T18:44:36.391Z","validUntil":"2026-12-15T18:44:36.391Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"notes":"new value"});
const invoicesCreated = await app.service("invoices").Model.create({"reference":"new value","invoice":"parentObjectId","customer":"parentObjectId","name":"new value","email":"new value","phone":"new value","billingAddress":"new value","taxNumber":"new value","paymentTerms":"new value","active":true,"quotation":`${quotationsCreated._id}`,"quoteDate":"2026-12-15T18:44:36.391Z","validUntil":"2026-12-15T18:44:36.391Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"notes":"new value","invoiceDate":"2026-12-15T18:44:36.391Z","dueDate":"2026-12-15T18:44:36.391Z","amountPaid":23,"balance":23});
const chartAccountsCreated = await app.service("chartAccounts").Model.create({"reference":"new value","invoice":`${invoicesCreated._id}`,"customer":"parentObjectId","name":"new value","email":"new value","phone":"new value","billingAddress":"new value","taxNumber":"new value","paymentTerms":"new value","active":true,"quotation":`${quotationsCreated._id}`,"quoteDate":"2026-12-15T18:44:36.391Z","validUntil":"2026-12-15T18:44:36.391Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"notes":"new value","invoiceDate":"2026-12-15T18:44:36.391Z","dueDate":"2026-12-15T18:44:36.391Z","amountPaid":23,"balance":23,"paymentDate":"2026-12-15T18:44:36.391Z","amount":23,"method":"new value","depositAccount":"parentObjectId","code":"new value","accountType":"new value","description":"new value"});

  beforeEach(async () => {
    thisService = await app.service("payments");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (payments)");
  });

  describe("#create", () => {
    const options = {"reference":"new value","invoice":`${invoicesCreated._id}`,"customer":"parentObjectId","name":"new value","email":"new value","phone":"new value","billingAddress":"new value","taxNumber":"new value","paymentTerms":"new value","active":true,"quotation":`${quotationsCreated._id}`,"quoteDate":"2026-12-15T18:44:36.391Z","validUntil":"2026-12-15T18:44:36.391Z","status":"new value","subtotal":23,"taxAmount":23,"total":23,"notes":"new value","invoiceDate":"2026-12-15T18:44:36.391Z","dueDate":"2026-12-15T18:44:36.391Z","amountPaid":23,"balance":23,"paymentDate":"2026-12-15T18:44:36.391Z","amount":23,"method":"new value","depositAccount":`${chartAccountsCreated._id}`,"code":"new value","accountType":"new value","description":"new value"};

    beforeEach(async () => {
      paymentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new payment", () => {
      assert.strictEqual(paymentCreated.reference, options.reference);
assert.strictEqual(paymentCreated.invoice.toString(), options.invoice.toString());
assert.strictEqual(paymentCreated.customer.toString(), options.customer.toString());
assert.strictEqual(paymentCreated.paymentDate.toISOString(), options.paymentDate);
assert.strictEqual(paymentCreated.amount, options.amount);
assert.strictEqual(paymentCreated.method, options.method);
assert.strictEqual(paymentCreated.status, options.status);
assert.strictEqual(paymentCreated.depositAccount.toString(), options.depositAccount.toString());
assert.strictEqual(paymentCreated.notes, options.notes);
    });
  });

  describe("#get", () => {
    it("should retrieve a payment by ID", async () => {
      const retrieved = await thisService.Model.findById(paymentCreated._id);
      assert.strictEqual(retrieved._id.toString(), paymentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"reference":"updated value","invoice":`${invoicesCreated._id}`,"customer":`${customersCreated._id}`,"paymentDate":"2026-12-15T18:44:36.391Z","amount":100,"method":"updated value","status":"updated value","depositAccount":`${chartAccountsCreated._id}`,"notes":"updated value"};

    it("should update an existing payment ", async () => {
      const paymentUpdated = await thisService.Model.findByIdAndUpdate(
        paymentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(paymentUpdated.reference, options.reference);
assert.strictEqual(paymentUpdated.invoice.toString(), options.invoice.toString());
assert.strictEqual(paymentUpdated.customer.toString(), options.customer.toString());
assert.strictEqual(paymentUpdated.paymentDate.toISOString(), options.paymentDate);
assert.strictEqual(paymentUpdated.amount, options.amount);
assert.strictEqual(paymentUpdated.method, options.method);
assert.strictEqual(paymentUpdated.status, options.status);
assert.strictEqual(paymentUpdated.depositAccount.toString(), options.depositAccount.toString());
assert.strictEqual(paymentUpdated.notes, options.notes);
    });
  });

  describe("#delete", async () => {
    it("should delete a payment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("customers").Model.findByIdAndDelete(customersCreated._id);
await app.service("quotations").Model.findByIdAndDelete(quotationsCreated._id);
await app.service("invoices").Model.findByIdAndDelete(invoicesCreated._id);
await app.service("chartAccounts").Model.findByIdAndDelete(chartAccountsCreated._id);;

      const paymentDeleted = await thisService.Model.findByIdAndDelete(paymentCreated._id);
      assert.strictEqual(paymentDeleted._id.toString(), paymentCreated._id.toString());
    });
  });
});