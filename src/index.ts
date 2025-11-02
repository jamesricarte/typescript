// Basic types
let sales: number = 123_456_789;
let course: string = "Typescript";
let is_published: boolean = false;

let level: any;

function render(document: any) {
  console.log(document);
}

// Arrays
let number: number[] = [1, 2, 3];

// Tupples
let user: [number, string] = [1, "James"];

// Enums
const enum Size {
  Small = 1,
  Medium,
  Large,
}
let mySize: Size = Size.Medium;
console.log(mySize);

// Functions
function calculateTax(income: number, taxYear: number = 2022): number {
  if (taxYear < 2022) return income * 1.2;
  return income * 1.3;
}

calculateTax(10_000);

// Objects
let staff: object;
staff = {
  id: 1,
  name: "Jomar",
  age: 30,
};
staff = [];

let employee: {
  readonly id: number;
  name: string;
  retire: (date: Date) => void;
} = { id: 1, name: "James", retire: (date: Date) => console.log(date) };

// Type aliases
type Employee = {
  readonly id: number;
  name: string;
  retire: (date: Date) => void;
};

let newEmployee: Employee = {
  id: 1,
  name: "James",
  retire: (date: Date) => console.log(date),
};

// Union types
function kgToLbs(weight: number | string): number {
  // Narrowing
  if (typeof weight === "number") return weight * 2.2;
  else return parseInt(weight) * 2.2;
}

kgToLbs(10);
kgToLbs("10");

// Intersection types
let weight: number & string;

type Draggable = {
  drag: () => void;
};

type Resizable = {
  resize: () => void;
};

type UIWidget = Draggable & Resizable;

let textBox: UIWidget = {
  drag: () => {},
  resize: () => {},
};

// Literal types (exact, specific)
type Quantity = 50 | 100;
let quantity: Quantity = 100;

type Metric = "cm" | "inch";
let metric: Metric = "cm";

// Nullable Types
function greet(name: string | null | undefined) {
  if (name) console.log(name.toUpperCase());
  else console.log("Hola!");
}

greet(null);

// Optional chaining
type Customer = {
  birthday?: Date;
};

function getCustomer(id: number): Customer | null | undefined {
  return id === 0 ? null : { birthday: new Date() };
}

let customer = getCustomer(0);
// Optional property access operator
console.log(customer?.birthday?.getFullYear());

// Optional element access operator
// customers?.[0]

// Optional call operator
let log: any = null;
log?.("a");
