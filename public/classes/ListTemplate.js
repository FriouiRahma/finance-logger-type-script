export class ListTemplate {
    constructor(container) {
        this.container = container;
    }
    render(item, heading, pos) {
        const li = document.createElement('li');
        const h4 = document.createElement('h4');
        h4.innerText = heading;
        li.append(h4);
        const p = document.createElement('p');
        p.innerText = item.format();
        li.append(p);
        if (pos === 'start') {
            this.container.prepend(li);
        }
        else {
            this.container.append(li);
        }
    }
}
const addUid = (obj) => {
    let uid = Math.floor(Math.random() * 100);
    return Object.assign(Object.assign({}, obj), { uid });
};
let docOne = addUid({ name: 'luigi', age: 30 });
console.log(docOne.name);
var ResouceType;
(function (ResouceType) {
    ResouceType[ResouceType["BOOK"] = 0] = "BOOK";
    ResouceType[ResouceType["AUTHOR"] = 1] = "AUTHOR";
    ResouceType[ResouceType["FILM"] = 2] = "FILM";
    ResouceType[ResouceType["DIRECTOR"] = 3] = "DIRECTOR";
    ResouceType[ResouceType["PERSON"] = 4] = "PERSON";
})(ResouceType || (ResouceType = {}));
const docThree = {
    uid: 30,
    ResouceType: ResouceType.BOOK,
    data: {
        name: 'yoshi'
    }
};
const docFour = {
    uid: 2,
    ResouceType: ResouceType.DIRECTOR,
    data: ['yoshi', 'shaun']
};
console.log(docThree, docFour);
let arr = ['ryu', 20, true];
arr[0] = 25;
arr[1] = 'yoshi';
arr = [30, false, 'yoshi'];
let tup = ['yoshi', 25, false];
tup[0] = 'ken';
tup[1] = 25;
let tup1;
tup1 = ['shun-li', 22];
//# sourceMappingURL=ListTemplate.js.map