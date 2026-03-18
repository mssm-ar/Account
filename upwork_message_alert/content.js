let alertInterval;  
let timerStarted = false;  
let postedCount = 0; // Keeps track of how many Discord notifications have been sent  
let hasLimited = false; // Whether we’ve stopped notifications after hitting the limit  
let previousUnreadCount = null; // Keeps track of the number of unread messages detected  

// Replace this with your Discord Webhook URL  
const DISCORD_WEBHOOK_URL_FIRST = 'https://discord.com/api/webhooks/1340083082082123869/ZFybWzveSNg1GDSES49zlqZb8bk2QZ8bXd69lo5YaNeY9OwvKV9UUVVVymKvFEnkobWF';  

// Function to send messages to Discord  
function sendMessageToDiscord(message, DISCORD_WEBHOOK_URL) {  
  fetch(DISCORD_WEBHOOK_URL, {  
    method: 'POST',  
    headers: {  
      'Content-Type': 'application/json'  
    },  
    body: JSON.stringify({  
      content: message  
    })  
  })  
  .then(response => {  
    if (response.ok) {  
      console.log('Message sent to Discord');  
    } else {  
      console.error('Failed to send message to Discord');  
    }  
  })  
  .catch(error => {  
    console.error('Error sending message to Discord:', error);  
  });  
}  

// Function to start the timer  
function startTimer() {  
  if (!timerStarted) {  
    timerStarted = true;  

    alertInterval = setInterval(() => {  
      const messageCountElement = document.getElementsByClassName('nav-bubble')[0]; // Message notification bubble  

      if (messageCountElement !== undefined) {  
        const messageCount = messageCountElement.textContent.trim(); // Get the notification badge's text  

        if (messageCount !== '') {  
          // If this is the first time seeing this unread count or if it's persisted  
          if (previousUnreadCount === null || previousUnreadCount !== messageCount) {  
            previousUnreadCount = messageCount; // Update tracking to current unread message count  
            postedCount = 0; // Reset the notification counter since this is a new notification  
            hasLimited = false; // Reset limit, allow notifications to start again  
            console.log('New unread messages detected. Notification state reset.');  
          }  

          // If we haven't hit the limit, send a notification  
          if (!hasLimited) {  
            sendMessageToDiscord('New message from PMH Walter Upwork.', DISCORD_WEBHOOK_URL_FIRST);  
            postedCount++;  

            // Check if we've now hit the limit  
            if (postedCount >= 3) {  
              hasLimited = true;  
              console.log('Message limit of 3 reached. Notifications paused.');  
            }  
          }  
        }  
      } else {  
        console.log('No message notification found.');  

        // Reset tracking state if there are no notifications  
        if (previousUnreadCount !== null) {  
          previousUnreadCount = null; // Clear previous unread count  
          postedCount = 0; // Reset the notification counter  
          hasLimited = false; // Reset limit  
          console.log('User appears to have read the messages. Notification state cleared.');  
        }  
      }  
    }, 5000); // Check every 5 seconds  
  }  
}  

// Start the timer immediately when the content script is loaded  
startTimer();