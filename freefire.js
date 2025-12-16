/*Toggling Options*/
const EWalletButton = document.getElementById('toggle-e-wallet');
const EWalletOptions = document.getElementById('e-wallet-options');
const BankButton = document.getElementById('toggle-bank');
const BankOptions = document.getElementById('bank-options');
const QrisButton = document.getElementById('toggle-qris');
const QrisOptions = document.getElementById('qris-options');

EWalletButton.addEventListener('click', function() {
    EWalletOptions.classList.toggle('hidden-ewallet');  // Toggles the 'hidden' class
    });
BankButton.addEventListener('click', function() {
    BankOptions.classList.toggle('hidden-bank');  // Toggles the 'hidden' class
    });
QrisButton.addEventListener('click', function() {
    QrisOptions.classList.toggle('hidden-qris');  // Toggles the 'hidden' class
    });



//SUBMIT BUTTONN STUFF
   
function openModal() {
    // Get the user's UID, top-up option, and payment method
    var uid = document.getElementById("usernameText").value;
    var topUpOption = document.querySelector('input[name="top-up-amount"]:checked').value;
    var paymentMethod = document.querySelector('input[name="payment-type"]:checked') ? document.querySelector('input[name="payment-type"]:checked').value : document.querySelector('input[name="bank "]:checked').value;

    // Populate the modal fields
    document.getElementById("userID").innerHTML = uid;
    document.getElementById("product").innerHTML = topUpOption;
    document.getElementById("paymentMethod").innerHTML = paymentMethod;

    // Open the modal
    document.getElementById("orderModal").style.display = "block";
  }

  // When the user clicks on <span> (x), close the modal
  span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Redirect to invoice.html when the Continue Payment button is clicked
document.getElementById("continuePayment").onclick = function() {
    window.location.href = "invoice.html";
}

// Get the modal and button elements
var modal = document.getElementById("orderModal");
var btn = document.getElementById("order_button");
var span = document.getElementsByClassName("close")[0];

// Add event listeners to the button and close span
btn.onclick = function() {
  openModal();
}

span.onclick = function() {
  modal.style.display = "none";
}

// Add event listener to window to close modal when clicked outside
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}