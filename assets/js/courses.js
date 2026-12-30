/*
 * Shows the months of the next course dates on the courses card at the top of
 * the services page, e.g. "March and April 2027, online". The dates themselves
 * are maintained in the course descriptions on that page.
 */
(function () {
	'use strict';

	var card = document.getElementById('course-months');
	var months = [];

	document.querySelectorAll('.course__dates').forEach(function (element) {
		var match = element.textContent.match(/([A-Z][a-z]+) (\d{4})/);
		var time = match && Date.parse('1 ' + match[0]);

		if (time && !months.some(function (month) { return month.time === time; })) {
			months.push({ time: time, name: match[1], year: match[2] });
		}
	});

	if (!card || !months.length) return;

	months.sort(function (a, b) { return a.time - b.time; });

	// The year follows the last month of each year only.
	var labels = months.map(function (month, i) {
		var next = months[i + 1];
		return next && next.year === month.year ? month.name : month.name + ' ' + month.year;
	});
	var last = labels.pop();

	card.textContent = (labels.length ? labels.join(', ') + ' and ' : '') + last + ', online';
})();
