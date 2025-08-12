import type { HasFormatter } from '../interface/HasFormatter.js';
export declare class Invoice implements HasFormatter {
    readonly client: string;
    private details;
    amount: number;
    constructor(client: string, details: string, amount: number);
    format(): string;
}
//# sourceMappingURL=Invoice.d.ts.map