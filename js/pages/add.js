import { apiAddItem } from "../api/apiAddItem.js";
function AddForm() {
  return ` <h2>Add New Warehouse Item</h2> 
    <hr />
    <form id="add-item-form">
    <label for="name">Item Name</label>
   <input type="text" id="item-name" placeholder="Enter item name"/>
   <label for="category">Category</label>
   <select id="category">
   <option value="" disabled selected>Select Category</option>
   <option value="Electronics">Electronics</option>
   <option value="Home">Home</option>
   <option value="Kitchen">Kitchen</option>
   <option value="Other">Other</option>
   </select>
   <label for="quantity">Stock Quantity</label>
   <input type="number" placeholder="Stock" id="stock-quantity"/>

   <button type="submit">Add Item</button>
   </form>
   <div id="result"></div>`;
}
async function handleSubmit(event) {
  event.preventDefault();
  const payload = {
    name: document.getElementById("item-name").value,
    category: document.getElementById("category").value,
    stock: Number(document.getElementById("stock-quantity").value),
    action: "View",
  };
  const result = document.getElementById("result");
  const form = document.getElementById("add-item-form");
  const { error, data } = await apiAddItem(payload);

  if (!error) {
    result.innerText = "✅item added Successfully.";
    result.style.color = "green";
    form.reset();
  } else {
    result.innerText = " Error adding item data.";
    result.style.color = "red";
  }
}
export default function render() {
  document.getElementById("app").innerHTML = AddForm();
  const form = document.getElementById("add-item-form");

  form.addEventListener("submit", handleSubmit);
}
