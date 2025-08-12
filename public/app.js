import { Invoice } from './classes/Invoice.js';
import { ListTemplate } from './classes/ListTemplate.js';
import { Payment } from './classes/Payment.js';
let docOne;
let docTwo;
let docs = [];
docOne = new Invoice('yoshi', 'web work', 250);
docTwo = new Payment('mario', 'plubing', 22);
docs.push(docOne);
docs.push(docTwo);
console.log(docs);
const invOne = new Invoice('mario', 'work on site web mario', 250);
const invTwo = new Invoice('luigi', 'work on site web luigi', 250);
let invoices = [];
invoices.push(invOne);
invoices.push(invTwo);
invoices.forEach((inv) => {
    console.log(inv.client, inv.amount, inv.format());
});
const anchor = document.querySelector('a');
const form = document.querySelector('.new-item-form');
const type = document.querySelector('#type');
const tofrom = document.querySelector('#tofrom');
const details = document.querySelector('#details');
const amount = document.querySelector('#amount');
const ul = document.querySelector('ul');
let templateList = new ListTemplate(ul);
let doc;
let values;
form.addEventListener('submit', (e) => {
    e.preventDefault();
    values = [tofrom.value, details.value, amount.valueAsNumber];
    console.log(...values);
    if (type.value === 'invoice') {
        doc = new Invoice(...values);
    }
    else {
        doc = new Payment(...values);
    }
    templateList.render(doc, type.value, 'end');
});
//# sourceMappingURL=app.js.map