// Get the input box element
let inputBox = document.getElementById('inputBox');

// Get all the button elements
let buttons = document.querySelectorAll('button');


// A simple way to track parenthesis balance for the '()' button
let openParenthesisCount = 0;
const operators = ['+', '-', '*', '/', '%', '.'];


// Loop through each button and add a click event listener
buttons.forEach(button => {
    button.addEventListener('click', (e) => {
        let buttonValue = e.target.innerHTML;

        // Handle specific button actions
        if (buttonValue === '=') {
            try {
                // Evaluate the expression in the input box
                // WARNING: The use of eval() is a security risk for untrusted input.
                // For a simple calculator, it is fine, but for production, other methods are recommended.
                inputBox.value = eval(inputBox.value.replace('%', '/100'));
            } catch (error) {
                // Display 'Error' if the expression is invalid
                inputBox.value = 'Error';
            }
        } 
        else if (buttonValue === 'AC') {
            // Clear the input box
            inputBox.value = '';
            openParenthesisCount = 0;
        }
        
         else if (buttonValue === 'DEL') {
            // Delete the last character
            inputBox.value = inputBox.value.slice(0, -1);
        } 
        else if (buttonValue === '()') {
            // Simple logic for the parenthesis button
            if (openParenthesisCount === 0 || inputBox.value.endsWith('(')) {
                inputBox.value += '(';
                openParenthesisCount++;
            } else {
                
                inputBox.value += ')';
                openParenthesisCount--;
            } 
        }
        else {
            // Check if the current button is an operator AND if the last character
            // in the input is also an operator.
            const lastChar = inputBox.value.slice(-1);
            if (operators.includes(buttonValue) && operators.includes(lastChar)) {
                // If both are operators, replace the last character with the new one
                inputBox.value = inputBox.value.slice(0, -1) + buttonValue;
            } else {
                // Append the button's value to the input box
                inputBox.value += buttonValue;
            }
        }
                
    });
});