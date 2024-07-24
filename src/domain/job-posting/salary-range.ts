export class SalaryAmount {
  
    private amount: number;

    constructor(amount: number) {
        if (amount < 0) {
            throw new Error("Salary amount cannot be less than cero");
        }
        this.amount = amount;
    }

    getAmount = () => this.amount;
}

export class SalaryRange {

    private minSalary: SalaryAmount;
    private maxSalary: SalaryAmount;
    private currency: string;
  
    constructor(
        minSalary: SalaryAmount, 
        maxSalary: SalaryAmount, 
        currency: string
    ) {
        if (minSalary.getAmount() > maxSalary.getAmount()) {
            throw new Error("Min salary cannot be greater than max salary");
        }
        this.minSalary = minSalary;
        this.maxSalary = maxSalary;
        this.currency = currency;
    }

    static fromPrimitives(primitives: { min_salary: number, max_salary: number, currency: string }) {
        return new SalaryRange(
            new SalaryAmount(primitives.min_salary),
            new SalaryAmount(primitives.max_salary),
            primitives.currency
        );
    }

    toPrimitives() {
        return {
            minSalary: this.minSalary.getAmount(),
            maxSalary: this.maxSalary.getAmount(),
            currency: this.currency
        };
    }

    getMinSalary = () => this.minSalary;

    getMaxSalary = () => this.maxSalary;

    getCurrency = () => this.currency;
}