const inputExpensesEl = document.querySelector(".input-expenses");
const addExpenseEl = document.querySelector(".add-expenses");
const addIncomeEl = document.querySelector(".add-income");
const expenseTotalEl = document.querySelector(".expense-total");
const deleteBtn = document.querySelector(".delete")

const totalFromLocalStorage = JSON.parse(localStorage.getItem("total"))

let total = 0

if (totalFromLocalStorage) {
    total = totalFromLocalStorage
    render(total)
}

addExpenseEl.addEventListener("click", function() {
    total -= parseFloat(inputExpensesEl.value)
    localStorage.setItem("total", total)
    inputExpensesEl.value = ""
    render(total)
});

addIncomeEl.addEventListener("click", function() {
    total += parseFloat(inputExpensesEl.value)
    localStorage.setItem("total", total)
    inputExpensesEl.value = ""
    render(total)
});

deleteBtn.addEventListener("click", function() {
    total = 0
    myList = []
    localStorage.clear()
    render(total)
})

function render(getTotal) {
    expenseTotalEl.innerHTML = `Total: ${getTotal}`
};