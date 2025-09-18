const API_URL = "http://localhost:3000/items"

const openCreateBtn = document.getElementById('openCreateBtn')
const formCard = document.getElementById('formCard')
const itemCard = document.getElementById('itemCard')
const cancelBtn = document.getElementById("cancelBtn")
const listCard = document.getElementById('listCard')
const itemsTableBody = document.getElementById('itemsTableBody')

const itemIdInput = document.getElementById('itemId')
const titleInput = document.getElementById('title')
const decInput = document.getElementById('description')

let items = []

// GET Action
async function fetchItems() {
  try {
    const res = await fetch(API_URL)
    console.log("Result", res)
    if (!res.ok) throw new Error("Failed to fetch the items")
    items = await res.json()
    renderItems(items)
    console.log(items)
  } catch (error) {
    showToast(error.message, 'error')
  }
}
function showToast(message, type = 'info') { }

function renderItems(itemList) {
  itemsTableBody.innerHTML = '';
  if (itemList.length === 0) {
    itemsTableBody.innerHTML = `<tr>
      <td colspan="3" class="p-2 text-center text-gray-500">No Items found</td>
    </tr>`;
    return;
  }


  itemList.forEach(item => {
    const tr = document.createElement('tr')
    tr.className = 'border-b'
    tr.innerHTML = `
      <td class="p-2 align-top font-medium">${item.title}</td>
      <td class="p-2 align-top">${item.description}</td>
      <td class="p-2 align-top">
        <button data-id="${item.id}"class="editBtn mr-2 px-2 py-1 bg-yellow-400 rounded">Edit</button>
        <button data-id="${item.id}" class="deleteBtn  px-2 py-1 bg-red-500 rounded">Delete</button>
      </td>
    `;

    itemsTableBody.appendChild(tr)
  })

  document.querySelectorAll('.editBtn').forEach(btn => btn.addEventListener('click', onEdit))
  document.querySelectorAll('.deleteBtn').forEach(btn => btn.addEventListener('click', onDelete))
}
function onEdit(e) {
  console.log("Event", e)
  const id = e.target.dataset.id
  const item = items.find(x => String(x.id) === String(id))

  if (!item) return showToast("Item not found", 'error')
  itemIdInput.value = item.id;
  titleInput.value = item.title || ''
  decInput.value = item.value || ''
  showForm()
}
function showForm() { }
function onDelete() {
  console.log("I want to delete this item")
}
fetchItems();

console.log("JS is here")