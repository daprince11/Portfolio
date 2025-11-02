document.getElementById("contact-form").addEventListener("submit", function(event){
  event.preventDefault();

  emailjs.send("service_k963zuj", "template_mwzc3g1", {
    from_name: document.getElementById("name").value,
    reply_to: document.getElementById("email").value,
    message: document.getElementById("message").value
  })
  .then(function() {
    document.getElementById("status").innerHTML = "Message sent successfully.";
  }, function(error) {
    document.getElementById("status").innerHTML = "Failed to send message. Try again.";
    console.log(error);
  });
});
