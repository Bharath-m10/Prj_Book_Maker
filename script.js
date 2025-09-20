//selecting popup box,overlay,add button,cancel button,add book button and book container
var popupBox = document.querySelector('.popup-box')
var popupOverlay = document.querySelector('.popup-overlay')
var addPopupButton = document.getElementById('add-popup-button')

addPopupButton.addEventListener("click",function(){
    popupOverlay.style.display = "block"
    popupBox.style.display = "block"
})

//selecting cancel button and adding event listener
var cancelPopup = document.getElementById('cancel-book')
cancelPopup.addEventListener("click",function(event){
    event.preventDefault()
    popupOverlay.style.display = "none"
    popupBox.style.display = "none" 
})

//select container,add-book,book-title-input,book-author-input,book-description-input
var Container = document.querySelector('.container')
var addBookButton = document.getElementById('add-book')
var bookTitleInput = document.getElementById('book-title-input')
var bookAuthorInput = document.getElementById('book-author-input')
var bookDescriptionInput = document.getElementById('book-description-input')

addBookButton.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement('div')
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${bookTitleInput.value}</h2>
            <h5>${bookAuthorInput.value}</h5>
            <p>${bookDescriptionInput.value}</p>
            <button onclick="deleteBook(event)">Delete</button>`
            Container.append(div)
            popupOverlay.style.display = "none"
            popupBox.style.display = "none"
})
function deleteBook(event){
    event.target.parentElement.remove()
}