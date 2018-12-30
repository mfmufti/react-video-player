export function getOffset(current, total, sliderWidth)
{
	return current / total * sliderWidth;
}

export function getTimeFromMousePosition(progressBarMouseX, progressBarWidth, duration)
{
	return ((progressBarMouseX) / progressBarWidth * duration) || 0; 
}

export function roundToNearest(i, n)
{
	return Math.round(i / n) * n;
}