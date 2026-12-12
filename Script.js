// Task 1: access employee info
const company = {
    name: "Tech Solutions",
    employees: {
        emp1: { name: "Ali", role: "Developer", salary: 80000 },
        emp2: { name: "Sara", role: "Designer", salary: 70000 }
    }
};
console.log(company.employees.emp1.role); // Ali's role
console.log(company.employees.emp2.salary); // Sara's salary

// Task 2: update product price
const product = {
    id: 101,
    name: "Headphones",
    price: 3500
};
product.price = 4000; // update price
console.log(product);

// Task 3: object with array
const student = {
    name: "Ahmed",
    age: 20,
    subjects: ["Math", "Physics", "Computer"]
};
console.log(student.subjects); // all subjects
console.log(student.subjects[1]); // second subject

// Task 4: array of objects
const students = [
    { name: "Ayesha", marks: 85 },
    { name: "Bilal", marks: 78 },
    { name: "Hina", marks: 92 }
];
console.log(students[0].name); // first student name
console.log(students[2].marks); // last student marks

// Task 5: nested object
const user = {
    username: "user123",
    profile: {
        email: "user@mail.com",
        address: {
            city: "Karachi",
            zip: "75000"
        }
    }
};
console.log(user.profile.email); // user email
console.log(user.profile.address.city); // city name

// Task 6: modify nested object value
const order = {
    orderId: 555,
    delivery: {
        status: "Pending",
        days: 5
    }
};
order.delivery.status = "Delivered"; // change status
console.log(order);

// Task 7: object with array of objects
const cart = {
    items: [
        { name: "Shirt", price: 2000 },
        { name: "Shoes", price: 5000 }
    ]
};
console.log(cart.items[1].price); // Shoes price
cart.items[0].price = 2200; // update Shirt price
console.log(cart.items);

// Task 8: add new property
const mobile = {
    brand: "Samsung",
    model: "S21"
};
mobile.price = 120000; // add price property
console.log(mobile);

// Task 9: loop through object properties
const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2022
};
for (let key in car) {
    console.log(key + ": " + car[key]); // print key and value
}

// Task 10: mini real-world object
const menuItem = {
    name: "Burger",
    price: 450,
    available: true
};
console.log(menuItem.name, menuItem.price); // item name and price
menuItem.available = false; // update availability
console.log(menuItem);
