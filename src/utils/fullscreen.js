export function getFullscreenElement()
{
	return (
		document.fullscreenElement ||
		document.webkitFullscreenElement ||
		document.mozFullScreenElement ||
		document.msFullscreenElement
	);
}

function triggerCallbacks(iterable, fullscreenElement)
{
	for (var i = 0; i < iterable.length; i++)
	{
		if (iterable[i].element === fullscreenElement)
		{
			iterable[i].callback();
		}
	}
}

var enterElements = [];
var exitElements = [];
var previousFullscreenElement = getFullscreenElement();

([
	"fullscreenchange",
	"webkitfullscreenchange",
	"mozfullscreenchange",
	"msfullscreenchange"
]).forEach(event =>
{
	document.addEventListener(event, () =>
	{
		var fullscreenElement = getFullscreenElement();

		if (fullscreenElement)
		{
			triggerCallbacks(enterElements, fullscreenElement);
		}

		if (previousFullscreenElement !== fullscreenElement)
		{
			triggerCallbacks(exitElements, previousFullscreenElement);
		}

		previousFullscreenElement = fullscreenElement;
	}, false);
});

export function addFullscreenEnterListener(element, callback)
{
	enterElements.push({element, callback});
}

export function addFullscreenExitListener(element, callback)
{
	exitElements.push({element, callback});
}

export function removeFullscreenEnterListener(element, callback)
{
	enterElements = enterElements.filter(e =>
		e.element === element && (!callback || e.callback === callback)
	);
}

Element.prototype.requestFullscreen = (
	Element.prototype.requestFullscreen ||
	Element.prototype.mozRequestFullScreen ||
	Element.prototype.webkitRequestFullscreen ||
	Element.prototype.msRequestFullscreen
);

document.exitFullscreen = (
	document.exitFullscreen ||
	document.mozCancelFullScreen ||
	document.webkitExitFullscreen ||
	document.msExitFullscreen
);

export function removeFullscreenExitListener(element, callback)
{
	exitElements = exitElements.filter(e =>
		e.element === element && (!callback || e.callback === callback)
	);
}

export function requestFullScreen(element)
{
	element.requestFullscreen();
}

export function exitFullScreen(element)
{
	if (element === getFullscreenElement())
	{
		document.exitFullscreen();
	}
}

export function isFullscreen(element)
{
	return element === getFullscreenElement();
}