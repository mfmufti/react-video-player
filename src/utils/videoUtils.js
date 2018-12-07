export function getCircleOffset(current, total, sliderWidth)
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