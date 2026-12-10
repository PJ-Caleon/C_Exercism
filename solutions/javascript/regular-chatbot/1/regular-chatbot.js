// @ts-check

/**
 * Given a certain command, help the chatbot recognize whether the command is valid or not.
 *
 * @param {string} command
 * @returns {boolean} whether or not is the command valid
 */

export function isValidCommand(command) {
  // True if chatbot is in index 0
  // False if chatbot is not in index 0 or does not exist
  const search = command.match(/chatbot/i);
  return search.index === 0;
}
/**
 * Given a certain message, help the chatbot get rid of all the emoji's encryption through the message.
 *
 * @param {string} message
 * @returns {string} The message without the emojis encryption
 */
export function removeEmoji(message) {
  return message.replace(/emoji\w*/gi, "");
}

/**
 * Given a certain phone number, help the chatbot recognize whether it is in the correct format.
 *
 * @param {string} number
 * @returns {string} the Chatbot response to the phone Validation
 */
export function checkPhoneNumber(number) {
  // Accepted format (+##) ###-###-###
  const validFormat = /^[(][+][0-9]{2}[)][\s]\d{3}-\d{3}-\d{3}$/;
  const response = validFormat.test(number);
  if (response) {
    return "Thanks! You can now download me to your phone.";
  } else {
    return `Oops, it seems like I can't reach out to ${number}`;
  }
}
/**
 * Given a certain response from the user, help the chatbot get only the URL.
 *
 * @param {string} userInput
 * @returns {string[] | null} all the possible URL's that the user may have answered
 */
export function getURL(userInput) {
  const validFormat = /[a-zA-Z]+[.][a-zA-Z]+/gi;
  return userInput.match(validFormat);
}

/**
 * Greet the user using the full name data from the profile.
 *
 * @param {string} fullName
 * @returns {string} Greeting from the chatbot
 */
export function niceToMeetYou(fullName) {
  // Use replacement method
  // Output: Nice to meet you, first name Last Name
  // Input: Last name, first name
  const nameArr = fullName.split(/,/);
  let response = "Nice to meet you, user";
  response = response.replace(/ user/g, `${nameArr[1] + " " + nameArr[0]}`);
  return response;
}
