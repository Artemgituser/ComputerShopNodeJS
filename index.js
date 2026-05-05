// import express from "express";
// import { create } from "express-handlebars";

import { initApp, port, app } from "./initApp.js";
import { initMiddlewares } from "./middlewares/initMiddlewares.js";
import { fakerFR as faker } from "@faker-js/faker";

//db + models
import "dotenv/config";
import { sequelize } from "./db.js";
import Type from "./models/Type.js";
import Product from "./models/Product.js";
import User from "./models/User.js";
import Customer from "./models/Customer.js";
import Invoice from "./models/Invoice.js";
import InvoiceLine from "./models/InvoiceLine.js";

//Routs
import { initRoutesWeb } from "./controllers/controller-web.js";
import { initRoutesApiTypes } from "./controllers/controller-types.js";
import { initRoutesApiProducts } from "./controllers/controller-products.js";
import { initRoutesApiUsers } from "./controllers/controller-users.js";
import { initRoutesApiCustomers } from "./controllers/controller-customers.js";
import { initRoutesApiInvoices } from "./controllers/controller-invoices.js";
import { initRoutesApiInvoicesLines } from "./controllers/controller-invoiceslines.js";
import { initErrorMiddleware } from "./middlewares/initMiddlewares.js";

//Postman

initApp();
initMiddlewares();

Product.belongsTo(Type, {
  foreignKey: "typeId",
  as: "type",
});
Type.hasMany(Product, {
  foreignKey: "typeId",
  as: "products",
});
Invoice.belongsTo(Customer, {
  foreignKey: "customerId",
  as: "customer",
});
Customer.hasMany(Invoice, {
  foreignKey: "customerId",
  as: "invoices",
});
InvoiceLine.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});
Product.hasMany(InvoiceLine, {
  foreignKey: "productId",
  as: "invoiceLines",
});
Invoice.hasMany(InvoiceLine, {
  foreignKey: "invoiceId",
  as: "lines",
});

InvoiceLine.belongsTo(Invoice, {
  foreignKey: "invoiceId",
  as: "invoice",
});

await sequelize.sync({ alter: true });
//Faker, fill the database Products
async function fillDatabase() {
  //   let users = await User.findAll();
  //   if (users.length > 0) return;
  //   for (let i = 0; i < 15; i++) {
  //     await User.create({
  //       username: faker.internet.username(),
  //       password: faker.internet.password(),
  //     });
  //   }
  // let customers = await Customer.findAll();
  // if (customers.length > 0) return;
  // for (let i = 0; i < 15; i++) {
  //   await Customer.create({
  //     name: faker.internet.username(),
  //     email: faker.internet.email(),
  //     adress: faker.location.street(),
  //     city: faker.location.city(),
  //     zip: faker.location.zipCode("#####"),
  //     phone: faker.phone.number({ style: "international" }),
  //   });
  // }
  // let invoices = await Invoice.findAll();
  // if (invoices.length > 0) return;
  // for (let i = 0; i < 5; i++) {
  //   await Invoice.create({
  //     date: faker.date.between({ from: "2023-01-01", to: Date.now() }),
  //     customerId: faker.number.int({ min: 16, max: 30 }),
  //     total: faker.commerce.price({
  //       min: 400.0,
  //       max: 1000.0,
  //       dec: 0,
  //       symbol: "$",
  //     }),
  //   });
  // }
  //   let types = await Product.findAll();
  //   // if (types.length > 0) return;
  //   for (let i = 0; i < 3; i++) {
  //     await Type.create({
  //       name: faker.commerce.department(),
  //     });
  //   }
  //   let products = await Product.findAll();
  //   // if (products.length > 0) return;
  //   for (let i = 0; i < 15; i++) {
  //     await Product.create({
  //       name: faker.commerce.productName(),
  //       description: faker.commerce.productDescription(),
  //       price: faker.commerce.price({ min: 100, max: 400, dec: 0, symbol: "$" }),
  //       typeId: faker.number.int({ min: 1, max: 3 }),
  //     });
  //   }
}
await fillDatabase();

initRoutesWeb();

initRoutesApiProducts(app);
initRoutesApiTypes(app);
initRoutesApiUsers(app);
initRoutesApiCustomers(app);
initRoutesApiInvoices(app);
initRoutesApiInvoicesLines(app);

// Always register error middleware last
initErrorMiddleware();

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
