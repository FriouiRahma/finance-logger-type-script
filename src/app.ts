import { Invoice } from './classes/Invoice.js';
import { ListTemplate } from './classes/ListTemplate.js';
import { Payment } from './classes/Payment.js';
import type { HasFormatter } from './interface/HasFormatter.js';

let docOne: HasFormatter;
let docTwo: HasFormatter;

let docs: HasFormatter[] = [];

docOne = new Invoice('yoshi','web work', 250);
docTwo = new Payment('mario', 'plubing', 22);

docs.push(docOne)
docs.push(docTwo)

console.log(docs)

const invOne = new Invoice('mario','work on site web mario', 250);
const invTwo = new Invoice('luigi','work on site web luigi', 250);

let invoices: Invoice[] = []
invoices.push(invOne)
invoices.push(invTwo)
invoices.forEach((inv) => {
    console.log(inv.client, inv.amount, inv.format())
})

const anchor = document.querySelector('a')!;

const form = document.querySelector('.new-item-form') as HTMLFormElement;

const type = document.querySelector('#type') as HTMLSelectElement;
const tofrom = document.querySelector('#tofrom') as HTMLInputElement;
const details = document.querySelector('#details') as HTMLInputElement;
const amount = document.querySelector('#amount') as HTMLInputElement;

const ul = document.querySelector('ul')!
let templateList = new ListTemplate(ul)
let doc: HasFormatter;
 let values: [string, string, number]

form.addEventListener('submit', (e: Event) => {
    e.preventDefault();
    values = [tofrom.value, details.value, amount.valueAsNumber]
    console.log(...values)
    if(type.value === 'invoice') {
        doc = new Invoice(...values )
    } else {
        doc = new Payment(...values )
    }
    templateList.render(doc, type.value, 'end')
})