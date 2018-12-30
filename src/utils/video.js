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

export function getPreviewStylesFromTime(time, previewSettings)
{
	var {gridSize, previewWidth, previewHeight, nextWidth, nextHeight, duration, baseUrl} = previewSettings;

	console.log(previewSettings);
	console.log(baseUrl, time, duration);

	if (time >= parseInt(duration) - gridSize[0] * gridSize[1] + 1)
	{
		gridSize = previewSettings.lastGridSize;
	}

	var gridSlots = gridSize[0] * gridSize[1];
	var gridSlotsMod = parseInt(time % gridSlots);

	return {
		backgroundImage: `url(${baseUrl}${parseInt(time / gridSlots)}.jpg)`,
		backgroundPosition: `-${previewWidth * (gridSlotsMod % gridSize[0])}px -${previewHeight * parseInt(gridSlotsMod / gridSize[0])}px`,
		backgroundSize: `${gridSize[0] * nextWidth}px ${gridSize[1] * nextHeight}px`,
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

export function generatePreviewSettings(values, callback)
{
	var previewSettings = {...values};

	// previewSettings.gridSize = values.gridSize;// || oldSettings.gridSize;
	// previewSettings.currentWidth = values.currentWidth;// || oldSettings.currentWidth;
	// previewSettings.currentHeight = values.currentHeight;//  || oldSettings.currentHeight;

	// if (values.duration)
	// {
	var gridSize = values.gridSize;

	previewSettings.lastGridSize = [
		gridSize[0],
		Math.ceil(parseInt(values.duration + 1) % (gridSize[0] * gridSize[1]) / gridSize[0])
	];
	// }
	// else
	// {
	// 	previewSettings.lastGridSize = oldSettings.lastGridSize;
	// }

	var image = new Image();
	image.src = values.baseUrl + "0.jpg";

	image.onload = function()
	{
		var {width, height} = this;
		var {nextWidth, nextHeight, duration} = values;
		var previewWidth, previewHeight;

		previewWidth = width / gridSize[0];

		if (duration < gridSize[0] * gridSize[1])
		{
			previewHeight = height / previewSettings.lastGridSize[1];
		}
		else
		{
			previewHeight = height / gridSize[1];
		}

		previewSettings.previewWidth = previewWidth;
		previewSettings.previewHeight = previewHeight;

		if (nextHeight)
		{
			if (!nextWidth)
			{
				previewSettings.nextWidth = nextHeight * previewWidth / previewHeight;
			}
		}
		else if (nextWidth)
		{
			previewSettings.nextHeight = previewHeight * nextWidth / previewWidth;
		}

		callback(previewSettings);
	}

	//var {nextHeight, nextWidth, currentHeight, currentWidth} = values;

	

	// if (values.videoHeight)
	// {
	// 	previewSettings.currentHeight =
	// 		(values.currentWidth || oldSettings.currentWidth)
	// 		* (values.videoHeight || oldSettings.currentHeight)
	// 		/ values.videoWidth;
		
	// 	previewSettings.nextHeight =
	// 		previewSettings.currentHeight
	// 		* (values.nextWidth || oldSettings.nextWidth)
	// 		/ (values.currentWidth || oldSettings.currentWidth)
	// }
	// else
	// {
	// 	previewSettings.currentHeight = oldSettings.currentHeight
	// 	previewSettings.nextHeight = oldSettings.nextHeight;
	// }
}

export function getPreviewDimensionsFromSprite(imageUrl, duration, gridSize, lastGridSize, callback)
{
	
}