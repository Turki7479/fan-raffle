function enterDraw(event) {
  event.preventDefault();

  let phone = document.getElementById("phone").value.trim();

  if (phone.length < 7) {
    alert("Please enter a valid phone number.");
    return false;
  }

  alert("🎉 You have successfully entered the draw!");
  return true;
}
