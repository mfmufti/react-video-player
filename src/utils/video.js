import { getFullscreenElement } from "./fullscreen";

export function getOffset(current, total, sliderWidth)
{
	//console.log(current, total, sliderWidth);
	return current / total * sliderWidth;
}

export function getBufferedIndex(buffered, time)
{
	var bufferedLength = buffered.length - 1;
	var i = 0;

	for (; i < bufferedLength; i++)
	{
		if (time >= buffered.start(i) && time <= buffered.end(i))
		{
			break;
		}
	}

	//return i < buffered.length ? i : -1;
	return bufferedLength < 0 ? 0 : buffered.end(i);
}

export function roundToNearest(i, n)
{
	return Math.round(i / n) * n;
}

export function getPreviewStylesFromTime(baseurl, seconds, currentWidth, nextWidth, nextHeight, gridSize)
{
	gridSize = gridSize || [5, 5];

	var gridSlots = gridSize[0] * gridSize[1];
	var gridSlotsMod = seconds % gridSlots;

	return {
		backgroundImage: `url(${baseurl}/C${parseInt(seconds / gridSlots)})`,
		backgroundPosition: `-${currentWidth * (gridSlotsMod % gridSize[0])}px -${currentWidth * parseInt(gridSlotsMod / gridSize[0])}px`,
		backgroundSize: `${grid[0] * nextWidth}px ${grid[1] * nextHeight}px`,
		width: nextWidth,
		height: nextHeight,
		overflow: "hidden"
	}
}

export function offsetLeft(element)
{
	var offset = 0;
	var fullscreenElement = getFullscreenElement();
	
	while (element)
	{
		if (element === fullscreenElement)
		{
			break;
		}
		
		offset += element.offsetLeft;
		element = element.offsetParent;
	}
	
	return offset;
}

export function getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration)
{
	return ((progressBarMouseX) / progressBarWidth * duration) || 0; 
}