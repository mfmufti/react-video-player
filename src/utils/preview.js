export function getImageDimensions(imageUrl, callback)
{
	var image = new Image();
	image.src = imageUrl;

	image.onload = function()
	{
		callback(this.width, this.height);
	}
}

export function generatePreviewSettings(values, callback)
{
	var previewSettings = {...values};
	var gridSize = values.gridSize;

	previewSettings.lastGridSize = [
		gridSize[0],
		Math.ceil(parseInt(values.duration + 1) % (gridSize[0] * gridSize[1]) / gridSize[0])
	];

	if (!(values.width && values.height))
	{
		getImageDimensions(
			values.baseUrl + "0.jpg",

			function(imageWidth, imageHeight)
			{
				var previewWidth, previewHeight;
				var {width, height} = values;

				previewWidth = imageWidth / gridSize[0];

				if (values.duration < gridSize[0] * gridSize[1])
				{
					previewHeight = imageHeight / previewSettings.lastGridSize[1];
				}
				else
				{
					previewHeight = imageHeight / gridSize[1];
				}

				if (width)
				{
					previewSettings.height = previewHeight * width / previewWidth;
				}
				else if (height)
				{
					previewSettings.width = height * previewWidth / previewHeight;
				}
				else
				{
					previewSettings.width = previewWidth;
					previewSettings.height = previewHeight;
				}

				callback(previewSettings);
			}
		);
	}
	else
	{
		callback(previewSettings);
	}

	// var image = new Image();
	// image.src = values.baseUrl + "0.jpg";

	// image.onload = function()
	// {
	// 	var {width, height} = this;
		

	// 	if (nextHeight)
	// 	{
	// 		if (!nextWidth)
	// 		{
	// 			previewSettings.nextWidth = nextHeight * previewWidth / previewHeight;
	// 		}
	// 	}
	// 	else if (nextWidth)
	// 	{
	// 		previewSettings.nextHeight = previewHeight * nextWidth / previewWidth;
	// 	}

	// 	callback(previewSettings);
	// }
}

export function getPreviewStylesFromTime(time, previewSettings)
{
	var {gridSize, width, height, duration, baseUrl} = previewSettings;

	if (time >= parseInt(duration) - gridSize[0] * gridSize[1] + 1)
	{
		gridSize = previewSettings.lastGridSize;
	}

	var gridSlots = gridSize[0] * gridSize[1];
	var gridSlotsMod = parseInt(time % gridSlots);

	return {
		backgroundImage: `url(${baseUrl}${parseInt(time / gridSlots)}.jpg)`,
		backgroundPosition: `-${width * (gridSlotsMod % gridSize[0])}px -${height * parseInt(gridSlotsMod / gridSize[0])}px`,
		backgroundSize: `${gridSize[0] * width}px ${gridSize[1] * height}px`,
		width: width,
		height: height,
		overflow: "hidden"
	}
}