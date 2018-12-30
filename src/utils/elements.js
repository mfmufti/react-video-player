import { getFullscreenElement } from "./fullscreen";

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
	return bufferedLength < 0 ? 0 : buffered.end(i);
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