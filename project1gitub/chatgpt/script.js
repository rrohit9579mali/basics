document.getElementById('send-button').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

async function sendMessage() {
    const userInput = document.getElementById('user-input').value.trim();
    if (userInput === '') return;

    // Add user message to the chat
    addMessage(userInput, 'user');
    document.getElementById('user-input').value = '';

    // Send user input to the server and get bot response
    const botResponse = await getBotResponse(userInput);
    addMessage(botResponse, 'bot');
}

function addMessage(text, sender) {
    const messageContainer = document.createElement('div');
    messageContainer.className = 'message ' + sender;
    messageContainer.innerText = text;
    document.getElementById('messages').appendChild(messageContainer);
    document.getElementById('chatbox').scrollTop = document.getElementById('chatbox').scrollHeight;
}

async function getBotResponse(userInput) {
    const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: userInput })
    });
    const data = await response.json();
    return data.reply;
}
