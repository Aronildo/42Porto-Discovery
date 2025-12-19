const leftInput = document.getElementById("left");

const rightInput = document.getElementById("right");

const operator = document.getElementById("operator");

const button = document.getElementById("calcBtn");

button.addEventListener("click", function () {
	const left = Number(leftInput.value);
	const right = Number(rightInput.value);
	const op = operator.value;

	if (
	isNaN(left) ||
	isNaN(right) ||
	left < 0 ||
	right < 0
	) {
	alert("Error :(");
	return;
	}

	console.log(left, op, right);

	let result;

	switch (op) {
		case "+":
			result = left + right;
			break;

		case "-":
			result = left - right;
			break;

		case "*":
			result = left * right;
			break;

		case "/":
			if (right === 0) {
				alert("It’s over 9000!");
				console.log("It’s over 9000!");
				return;
			}
			result = left / right;
			break;

		case "%":
			if (right === 0) {
				alert("It’s over 9000!");
				console.log("It’s over 9000!");
				return;
			}
			result = left % right;
			break;

		default:
			alert("Error :(");
			return;
	}

	alert(result);
	console.log(result);
});
