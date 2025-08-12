import type { HasFormatter } from '../interface/HasFormatter.js'
export class ListTemplate {
    constructor(private container: HTMLUListElement){}

    render(item: HasFormatter, heading: string, pos: 'start' | 'end') {
        const li = document.createElement('li');

        const h4 = document.createElement('h4');
        h4.innerText = heading;
        li.append(h4);

        const p = document.createElement('p');
        p.innerText = item.format();
        li.append(p)

        if(pos === 'start') {
            this.container.prepend(li)
        } else {
            this.container.append(li)
        }
     }
    }
   
const addUid = <T extends {name: string}>(obj: T) => {
    let uid = Math.floor(Math.random() * 100);
    return {...obj, uid}
}
let docOne = addUid({name: 'luigi', age: 30})

console.log(docOne.name)

enum ResouceType { BOOK, AUTHOR, FILM, DIRECTOR, PERSON}

interface Resource<T> {
    uid: number,
    ResouceType: ResouceType,
    data: T
}


const docThree: Resource<object> = {
    uid: 30,
    ResouceType: ResouceType.BOOK,
    data: {
        name: 'yoshi'
    }
}

const docFour: Resource<string[]> = {
    uid: 2,
    ResouceType: ResouceType.DIRECTOR,
    data: ['yoshi', 'shaun']
}

console.log(docThree, docFour)

let arr = ['ryu', 20, true]
arr[0] = 25
arr[1] = 'yoshi'
arr = [30, false, 'yoshi']

let tup: [string, number, boolean] = ['yoshi', 25, false]

tup[0] = 'ken'
tup[1] = 25

let tup1: [string, number];
tup1 = ['shun-li', 22]