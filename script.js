let textField = document.querySelector("#textField");

let todoItems = [];

todoItems = JSON.parse(localStorage.getItem("todoItems")) || [];
console.log(todoItems);

const handleRender = () => {
  let mainDiv = document.querySelector(".mainDiv");

  if (todoItems.length === 0) {
    mainDiv.innerHTML = `<h4 class="text-danger text-center mt-5">YOUR TODO LIST IS EMPTY!</h4>`;
    return;
  } else {
    mainDiv.innerHTML = todoItems
      .map((items, index) => {
        return `<div class="row mb-4 ps-4">
                        <div class="col-5 col-md-5 myCol"><span class="arrayItems text-primary">${items}</span></div>

                        <div class="col-3 col-md-3 myCol"> 
                            <button onclick="handleDelete(${index})" type="button" class="btn btn-danger">DELETE</button>
                        </div>

                        <div class="col-4 col-md-4 myCol ps-md-4">
                            <button onclick="handleUpdate(${index})" type="button" class="btn btn-success">UPDATE</button>
                        </div>      
                </div>`;
      })
      .join("");
  }
};

handleRender();

const handleValidate = () => {
  let value = textField.value.trim();
  if (value === "") {
    textField.classList.add("is-invalid");
    return false;
  } else {
    textField.classList.remove("is-invalid");
    return value;
  }
};

const handleInsert = () => {
  let fineItem = handleValidate();
  if (!fineItem) return;
  if (todoItems.includes(fineItem)) {
    window.alert("DUPLICATE ENTRY IS NOT ALLOWED");
    textField.value = "";
  } else {
    todoItems.push(fineItem);
    handleSync();
    textField.value = "";
  }
};

const handleDelete = (index) => {
  todoItems.splice(index, 1);
  handleSync();
};

const handleUpdate = (index) => {
  let fineItem = handleValidate();
  if (!fineItem) return;

  if (todoItems.includes(fineItem) && todoItems[index] !== fineItem) {
    window.alert("DUPLICATE ENTRY IS NOT ALLOWED");
    textField.value = "";
  } else {
    todoItems.splice(index, 1, fineItem);
    handleSync();
    textField.value = "";
  }
};

const handleSync = () => {
  localStorage.setItem("todoItems", JSON.stringify(todoItems));
  handleRender();
};
