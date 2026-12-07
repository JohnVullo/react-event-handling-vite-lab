// Code PasswordInput Component Here

function handleChange(){
    console.log("Entering password...")
}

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