const balloon = document.getElementById('balloon');

let size = 200;

const maxSize = 420;

const minSize = 200;

const colors = ['red', 'green', 'blue'];

let colorIndex = 0;



balloon.addEventListener('click', () => {
	size += 10;
	
	if (size > maxSize) {
		size = minSize;
	}

	colorIndex = (colorIndex + 1) % colors.lenght;

	balloon.style.width = size + 'px';
	balloon.style.height = size + 'px';
	balloon.style.backgroundColor = colors[colorIndex];
});

balloon.addEventListener('mouseleave', () => {
	size -= 5;

	if (size < minSize) size = minSize;

	colorIndex = (colorIndex - 1 + colors.length) % colors.lenght;

	balloon.style.width = size + 'px';
	balloon.style.height = size + 'px';
	balloon.style.backgroundColor = colors[colorIndex];
});
