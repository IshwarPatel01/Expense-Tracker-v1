// // State

// // expenses = [
// //   {
// //     id,
// //     title,
// //     amount,
// //     category,
// //     date
// //   }
// // ]


// // Storage

// // saveExpenses()
// // loadExpenses()

// // Actions

// // addExpense()
// // deleteExpense()
// // editExpense()
// // searchExpense()
// // filterCategory()


// // Render
// // renderExpenses(list)
// // renderStats()


// // Startup
// // loadExpenses()
// // renderExpenses(expenses)

// const titleInput = document.querySelector(".expense__title-input")
// const amtInput = document.querySelector(".expense__amount-input")
// const addExpensesBtn = document.querySelector(".expense__add-btn")
// const expenseCategory = document.querySelector(".expense__category")
// const expenseDate = document.querySelector(".expense__date")
// const expenseList  = document.querySelector(".expense__list")
// const expenseSearch = document.querySelector(".expense__search")

// let expenses = []
// let count = 0
// let editingExpenseId = null

// function saveExpenses(){
//    localStorage.setItem("expense", JSON.stringify(expenses))
// }

// function loadExpenses() {
//     let raw = localStorage.getItem("expense")

//     let parsed = JSON.parse(raw)

//     expenses = parsed || []

//     let lastExpenseId = expenses[expenses.length -1]
    
//     if(lastExpenseId){
//         count = lastExpenseId.id
//     }else{
//         count = 0
//     }
// }
    

// addExpensesBtn.addEventListener("click" ,addExpense)


// function addExpense(){
//     let cleanTitleInput = titleInput.value.trim()
//     let amtValueInput = Number(amtInput.value)
//     let categoryInput = expenseCategory.value
//     let dateInput = expenseDate.value
  
//     if(cleanTitleInput === "" || 
//         isNaN(amtValueInput)|| 
//         amtValueInput <= 0 ||
//         categoryInput === "" || 
//         dateInput === "") return

//     if(editingExpenseId === null){
        
//     count++

//     const expenseObj = {
//         id: count,
//         title : cleanTitleInput,
//         amount : amtValueInput,
//         category : categoryInput,
//         date : dateInput
//     }
    
//     expenses.push(expenseObj)
//     }else{
//         let foundExpense = expenses.find(expense => expense.id === editingExpenseId)

//         foundExpense.title = cleanTitleInput
//         foundExpense.amount = amtValueInput
//         foundExpense.category = categoryInput
//         foundExpense.date = dateInput
//     }


//     saveExpenses()

//     renderExpenses(expenses)

//     renderStats()

//     titleInput.value = ""
//     amtInput.value = ""
//     expenseCategory.value = ""
//     expenseDate.value = ""

//     editingExpenseId = null
// }

// expenseList.addEventListener("click", deleteExpense)

// function deleteExpense(e) {
     
//     if(e.target.className === "expense-card__delete-btn"){
//         let clickedId = Number(e.target.parentElement.parentElement.id)
        
//         expenses = expenses.filter(expense => expense.id !== clickedId)

//         saveExpenses()
//         renderExpenses(expenses)
//             renderStats()

//     }
    
// }

// expenseList.addEventListener("click", editExpense)      

// function editExpense(e) {

//     if(e.target.className === "expense-card__edit-btn"){
//         let clickedId = Number(e.target.parentElement.parentElement.id)

//         let foundExpense = expenses.find(expense => expense.id === clickedId)

//         titleInput.value = foundExpense.title
//         amtInput.value = foundExpense.amount
//         expenseCategory.value = foundExpense.category
//         expenseDate.value = foundExpense.date


//         editingExpenseId = foundExpense.id
//     }
// }
    
        
        
// expenseSearch.addEventListener("input", searchExpense)

// function searchExpense(e) {
       
//     let searchText = e.target.value.toLowerCase()

//     let foundExpense = expenses.filter(e => e.title.toLowerCase().includes(searchText))
    
//     renderExpenses(foundExpense)
//     renderStats()

    
    
// }
        
        
// const categoryFilter = document.querySelector(".expense__filter-category")
// // console.log(category);


// categoryFilter.addEventListener("change", filterCategory)

// function filterCategory(e) {

//     let selectedCategory = e.target.value

//     if(selectedCategory === "All"){
//         renderExpenses(expenses)
//     }else{

//         let foundCategoryExpenses = expenses.filter(expense => expense.category === selectedCategory) 
    
//         renderExpenses(foundCategoryExpenses)
//     }

// }

    



// function renderExpenses(list) {
//     expenseList.textContent = ""

//    list.forEach((expense) => {
//      const newArticle = document.createElement("article")
//     // console.log(newArticle);
    
//     newArticle.id = expense.id 
//     newArticle.classList.add("expense-card")

//     newArticle.innerHTML = `
//             <h2>${expense.title}</h2>

//             <p>$${expense.amount}</p>

//             <p>${expense.category}</p>

//             <p>${expense.date}</p>

//             <div class="expense-card__actions">

//                 <button class="expense-card__edit-btn">
//                     Edit
//                 </button>

//                 <button class="expense-card__delete-btn">
//                     Delete
//                 </button>

//             </div>
    
//     `
//         expenseList.appendChild(newArticle)

//     })
// }




// const expenseTotalCount = document.querySelector(".expense__total-count")   
// const expenseTotalAmt = document.querySelector(".expense__total-amount")

// function renderStats() {
//     const totalExpenseAmt = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
//    const totalExpenseCount = expenses.length
   
//    expenseTotalCount.textContent = totalExpenseCount
//    expenseTotalAmt.textContent = `$${totalExpenseAmt}`
   
   
// }

// loadExpenses()
// renderExpenses(expenses)
// renderStats()



 
const titleInput = document.querySelector(".expense__title-input")
const amtInput = document.querySelector(".expense__amount-input")
const addExpensesBtn = document.querySelector(".expense__add-btn")
const expenseCategory = document.querySelector(".expense__category")
const expenseDate = document.querySelector(".expense__date")
const expenseList  = document.querySelector(".expense__list")
const expenseSearch = document.querySelector(".expense__search") 
const expenseTotalCount = document.querySelector(".expense__total-count")   
const expenseTotalAmt = document.querySelector(".expense__total-amount")
 
let expenses = []
let count = 0
let editingExpenseId = null
 
function saveExpenses(){
   localStorage.setItem("expense", JSON.stringify(expenses))
}
 
function loadExpenses() {
    let raw = localStorage.getItem("expense")
 
    let parsed = JSON.parse(raw)
 
    expenses = parsed || []
 
    // FIX: use the max id ever seen, not just the last array item's id.
    // Using the last item breaks after deletes/reorders and can cause
    // duplicate ids down the line.
    count = expenses.reduce((max, expense) => Math.max(max, expense.id), 0)
}
 
 
addExpensesBtn.addEventListener("click" ,addExpense)
 
 
function addExpense(){
    let cleanTitleInput = titleInput.value.trim()
    let amtValueInput = Number(amtInput.value)
    let categoryInput = expenseCategory.value
    let dateInput = expenseDate.value
  
    if(cleanTitleInput === "" || 
        isNaN(amtValueInput)|| 
        amtValueInput <= 0 ||
        categoryInput === "" || 
        dateInput === "") return
 
    if(editingExpenseId === null){
        
    count++
 
    const expenseObj = {
        id: count,
        title : cleanTitleInput,
        amount : amtValueInput,
        category : categoryInput,
        date : dateInput
    }
    
    expenses.push(expenseObj)
    }else{
        let foundExpense = expenses.find(expense => expense.id === editingExpenseId)
 
        // FIX: guard against the item having been deleted while editing.
        // Without this, foundExpense is undefined and the next line throws.
        if(!foundExpense){
            editingExpenseId = null
            return
        }
 
        foundExpense.title = cleanTitleInput
        foundExpense.amount = amtValueInput
        foundExpense.category = categoryInput
        foundExpense.date = dateInput
    }
 
 
    saveExpenses()
 
    renderExpenses(expenses)
 
    renderStats(expenses)
 
    titleInput.value = ""
    amtInput.value = ""
    expenseCategory.value = ""
    expenseDate.value = ""
 
    editingExpenseId = null
}
 
expenseList.addEventListener("click", deleteExpense)
 
function deleteExpense(e) {
     
    if(e.target.className === "expense-card__delete-btn"){
        let clickedId = Number(e.target.parentElement.parentElement.id)
 
        // FIX: if the card being deleted is the one currently loaded
        // into the edit form, cancel the edit so a later submit doesn't
        // crash trying to find a now-deleted expense.
        if(editingExpenseId === clickedId){
            editingExpenseId = null
            titleInput.value = ""
            amtInput.value = ""
            expenseCategory.value = ""
            expenseDate.value = ""
        }
 
        expenses = expenses.filter(expense => expense.id !== clickedId)
 
        saveExpenses()
        renderExpenses(expenses)
        renderStats(expenses)
 
    }
    
}
 
expenseList.addEventListener("click", editExpense)      
 
function editExpense(e) {
 
    if(e.target.className === "expense-card__edit-btn"){
        let clickedId = Number(e.target.parentElement.parentElement.id)
 
        let foundExpense = expenses.find(expense => expense.id === clickedId)
 
        titleInput.value = foundExpense.title
        amtInput.value = foundExpense.amount
        expenseCategory.value = foundExpense.category
        expenseDate.value = foundExpense.date
 
 
        editingExpenseId = foundExpense.id
    }
}
    
        
        
expenseSearch.addEventListener("input", searchExpense)
 
function searchExpense(e) {
       
    let searchText = e.target.value.toLowerCase()
 
    let foundExpense = expenses.filter(e => e.title.toLowerCase().includes(searchText))
    
    renderExpenses(foundExpense)
    // FIX: stats now reflect the filtered list being shown, not the
    // full unfiltered expenses array.
    renderStats(foundExpense)
 
    
    
}
        
        
const categoryFilter = document.querySelector(".expense__filter-category")
// console.log(category);
 
 
categoryFilter.addEventListener("change", filterCategory)
 
function filterCategory(e) {
 
    let selectedCategory = e.target.value
 
    if(selectedCategory === "All"){
        renderExpenses(expenses)
        renderStats(expenses)
    }else{
 
        let foundCategoryExpenses = expenses.filter(expense => expense.category === selectedCategory) 
    
        renderExpenses(foundCategoryExpenses)
        renderStats(foundCategoryExpenses)
    }
 
}
 
    
 
 
 
function renderExpenses(list) {
    expenseList.textContent = ""
 
   list.forEach((expense) => {
     const newArticle = document.createElement("article")
    
    newArticle.id = expense.id 
    newArticle.classList.add("expense-card")
 
    // FIX: build the card with safe DOM APIs instead of innerHTML +
    // raw user input. Previously, a title/category containing HTML
    // (e.g. "<img src=x onerror=alert(1)>") would execute as markup.
    // textContent always renders as plain text, closing the XSS hole.
 
    const titleEl = document.createElement("h2")
    titleEl.textContent = expense.title
 
    const amountEl = document.createElement("p")
    amountEl.textContent = `$${expense.amount}`
 
    const categoryEl = document.createElement("p")
    categoryEl.textContent = expense.category
 
    const dateEl = document.createElement("p")
    dateEl.textContent = expense.date
 
    const actions = document.createElement("div")
    actions.classList.add("expense-card__actions")
 
    const editBtn = document.createElement("button")
    editBtn.classList.add("expense-card__edit-btn")
    editBtn.textContent = "Edit"
 
    const deleteBtn = document.createElement("button")
    deleteBtn.classList.add("expense-card__delete-btn")
    deleteBtn.textContent = "Delete"
 
    actions.append(editBtn, deleteBtn)
    newArticle.append(titleEl, amountEl, categoryEl, dateEl, actions)
 
    expenseList.appendChild(newArticle)
 
    })
}
 
 
 
function renderStats(list) {
    const totalExpenseAmt = list.reduce((sum, expense) => sum + expense.amount, 0);
    
   const totalExpenseCount = list.length
   
   expenseTotalCount.textContent = totalExpenseCount
   expenseTotalAmt.textContent = `$${totalExpenseAmt}`
   
   
}
 
loadExpenses()
renderExpenses(expenses)
renderStats(expenses)