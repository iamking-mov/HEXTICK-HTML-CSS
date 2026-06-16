function SubmitReview(){
    const message = document.getElementById("review-text").value.trim();

    if(!message)
    {
        alert("Please leave a review!!"); // this will make sure a popup comes up when you do not write anything in the description 

    }else
    {
        alert("Thank you for your review!!!"); // this will make sure a popup comes up when you click on the submit review button below the decription 
    }
}

function displayDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', 
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
    };
    
    // Format the date and time
    const formattedDateTime = now.toLocaleString('en-US', options);
    
    // Display the formatted date and time in the "date-time" element
    document.getElementById('date-time').textContent = formattedDateTime;
}

// this will call the function when the page loads
window.onload = displayDateTime;

// it changes the time and seconds in real time
setInterval(displayDateTime, 1000);