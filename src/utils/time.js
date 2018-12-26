export default function getTimeObject(time)
{
	var output = {time};

	var seconds = parseInt(time) % 60;
	var minutes = parseInt(time / 60);

	if (minutes >= 60)
	{
		output.formattedTime = minutes % 60 + ":" + ("0" + parseInt(minutes % 60)).slice(-2) +
			":" + ("0" + seconds).slice(-2);
	}
	else
	{
		output.formattedTime = parseInt(minutes) + ":" + ("0" + seconds).slice(-2);
	}

	return output;
}