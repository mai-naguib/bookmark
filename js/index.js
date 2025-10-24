//all bookmark array
var bookmarkList = []
//restore bookmark array
if (localStorage.getItem("updateBookmarkList") != null) {
  bookmarkList = JSON.parse(localStorage.getItem("updateBookmarkList"))
  display(bookmarkList)
}
var bookmarkNameInput=document.getElementById("bookmarkName")
var bookmarkURLInput=document.getElementById("bookmarkURL")
 var tableContentElement = document.getElementById("tableContent");
 var bookmarkInputsRegex={
  bookmarkName:/^[A-Za-z0-9_]{3,}[/s]*[A-Za-z0-9_/s]*$/,
  bookmarkURL:/^[a-z]+\.[A-Za-z0-9_]{2,}\.?[(A-Za-z0-9_)]{1,}$/,
}
// console.log(tableContentElement)

 function display() {
     var tableContentElement = document.getElementById("tableContent");
   var tableContentStr = ``
  for (var i = 0; i < bookmarkList.length; i++) {
    tableContentStr += `<tr>
                <td>${i+1}</td>
                <td>${bookmarkList[i].bookmarkName}</td>              
                <td>
                  <button onclick="visitBookmark('${"https://"+(bookmarkList[i].bookmarkURL)}')" class="btn btn-visit" data-index="0" >
                    <i class="fa-solid fa-eye pe-2"></i>Visit
                  </button>
                </td>
                <td>
                  <button onclick="deleteBookmark(${i})"class="btn btn-delete pe-2" data-index="0">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                  </button>
                </td>
            </tr>`
} 
tableContentElement.innerHTML=tableContentStr;
}

function displayAlert() {
     var boxInfo = document.getElementById("boxAlert");
     var boxInfoStr = `<div class="box-conent bg-white p-4 rounded-2 shadow-lg">
        <header class="box-header w-100 d-flex justify-content-between align-items-center mb-4">
          <div class="circles d-flex">
            <span class="rounded-circle me-2"></span>
            <span class="rounded-circle me-2"></span>
            <span class="rounded-circle me-2"></span>
          </div>
          <button class="btn border-0" id="closeBtn">
            <i onclick="xmark()" class="fa-solid fa-xmark close fs-3"></i>
          </button>
        </header>
        <p class="m-0 pb-2">
          Site Name or Url is not valid, Please follow the rules below :
        </p>
        <ol class="rules list-unstyled m-0">
          <li>
            <i class="fa-regular fa-circle-right p-2"></i>Site name must
            contain at least 3 characters
          </li>
          <li>
            <i class="fa-regular fa-circle-right p-2"></i>Site URL must be a
            valid one
          </li>
        </ol>
      </div>`;

boxInfo.innerHTML=boxInfoStr;
}
function submitBookmark() {
   if(isValidbookmarkInfo(bookmarkInputsRegex.bookmarkName,bookmarkNameInput) &
  isValidbookmarkInfo(bookmarkInputsRegex.bookmarkURL,bookmarkURLInput)){
  var bookmark =
  {
    bookmarkName: bookmarkNameInput.value,
    bookmarkURL: bookmarkURLInput.value,
  }
  bookmarkList.push(bookmark);
  // save arrey in local storage
  localStorage.setItem("updateBookmarkList", JSON.stringify(bookmarkList));
   resetAllInputs();
   display(bookmarkList);
}
else{
  var boxInfo = document.getElementById("boxAlert");
  boxInfo.classList.replace("d-none","d-block")
  displayAlert()
}
}
function xmark() {
  var boxInfo = document.getElementById("boxAlert");
  boxInfo.classList.replace("d-block","d-none")
}



//reset all inputs fun
function resetAllInputs() {
  bookmarkNameInput.value = null;
  bookmarkURLInput.value = null;


  // productNameInput.classList.remove("is-valid","is-invalid");
  // productPriceInput.classList.remove("is-valid","is-invalid");
  // productCategoryInput.classList.remove("is-valid","is-invalid");
  // productDescriptionInput.classList.remove("is-valid","is-invalid");

}
//delete bookmark fun
function deleteBookmark(deletedIndex) {
  bookmarkList.splice(deletedIndex, 1)

  //save array again in local storage
  localStorage.setItem("updateBookmarkList", JSON.stringify(bookmarkList));

  // update product display
   display(bookmarkList);
}
//visit bookmark fun
function visitBookmark(url) {
  
window.open(url,"_blank");

}
// validation
function isValidbookmarkInfo(regex,bookmarkInput) {
  if (regex.test(bookmarkInput.value)) {
    bookmarkInput.classList.add("is-valid")
    bookmarkInput.classList.remove("is-invalid")
    // bookmarkInput.nextElementSibling.classList.replace("d-block","d-none")

    return true;
  }
  else{
        bookmarkInput.classList.add("is-invalid");
    bookmarkInput.classList.remove("is-valid");
        // bookmarkInput.nextElementSibling.classList.replace("d-none","d-block")


return false;

  }
}