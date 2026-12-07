// Code SubmitButton Component Here

//This function logs when the users mouse was on the submit button
function handleEnter(){
    console.log("Mouse Entering")
}

//This function logs when the users mouse left the submit button
function handleLeave(){
    console.log("Mouse Exiting")
}

//This component handles the submit button.  There is an event handler when the user
//hovers the mouse over the submit button and when it leaves.  It calls either handleEnter
//or handleLeave function to display when the user used the mouse over the button 
function SubmitButton (){
    return(
        <button 
        type="submit"
        onMouseEnter={() => handleEnter()}
        onMouseLeave={() => handleLeave()}>
        Submit Password</button>
    )
}

export default SubmitButton;