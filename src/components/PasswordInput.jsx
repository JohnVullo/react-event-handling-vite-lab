// Code PasswordInput Component Here

//This function displays the text "Entering Password" while user is typing
function handleChange(){
    console.log("Entering password...")
}

//This component creates a text box for a password. It also has an event handler
//that checks of the user is currently entering a password and passes it to handleChange
function PasswordInput (){
    return(
        <input type="password" 
        id="password" 
        placeholder="Enter password"
        onChange={() => handleChange()}>
        </input>
  
    )
}

export default PasswordInput;