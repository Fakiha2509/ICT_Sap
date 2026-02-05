const form=document.getElementById("contactForm")
const error=document.getElementById("error")

form.addEventListener("submit",e=>{
e.preventDefault()

const name=document.getElementById("name").value.trim()
const email=document.getElementById("email").value.trim()
const message=document.getElementById("message").value.trim()

if(!name||!email||!message){
error.textContent="All fields are required"
return
}

if(!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/i.test(email)){
error.textContent="Enter a valid email"
return
}

error.textContent="Message sent successfully!"
form.reset()
})
