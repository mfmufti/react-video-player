export function generatePreviewSettings(values, callback)
{
	var previewSettings = {...values};
	var gridSize = values.gridSize;

	previewSettings.lastGridSize = [
		gridSize[0],
		Math.ceil(parseInt(values.duration + 1) % (gridSize[0] * gridSize[1]) / gridSize[0])
	];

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
}

export function getPreviewStylesFromTime(time, previewSettings)
{
	var {gridSize, previewWidth, previewHeight, nextWidth, nextHeight, duration, baseUrl} = previewSettings;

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