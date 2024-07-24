
export class SalaryRange {

    private minSalary: number; 
    private maxSalary: number; 
    private currency: string;
  
    constructor({ minSalary, maxSalary, currency }: { minSalary: number, maxSalary: number, currency: string }) {
        this.minSalary = minSalary;
        this.maxSalary = maxSalary;
        this.currency = currency
    }

    getMinSalary() {
        return this.minSalary;
    }

    getMaxSalary() {
        return this.maxSalary;
    }

    getCurrency() {
        return this.currency;
    }
}